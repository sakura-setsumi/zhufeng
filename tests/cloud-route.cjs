// 仅测试需要 Playwright 和 Chrome，在项目根目录执行 node tests/cloud-route.cjs。
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')

// 将验证函数嵌入页面副本，直接驱动游戏自己的物理循环。发行文件不暴露调试接口。
function verifyRoute() {
  function check(ok, description) {
    if (!ok) throw Error(description)
  }
  const layouts = new Map()
  check(starts.length === 10 && shardItems.length === 30 && si.y === 1500, '十境或风羽数量异常')
  _n = 'play'
  for (const b of precincts) {
    const {p, q, outside, terraces, begin, end, length} = b
    // 不使用区域名、配色和左右朝向区分玩法。
    const entry = terraces ? b.bend : b.A === begin ? '先入室' : Math.abs(b.B-end)<.1 ? '后入室' : '中段入室'
    const signature = [outside[0].form, b.style, entry, outside.map(a=>+a.cross).join('')].join('/')
    const matches = layouts.get(signature) || []
    matches.push(b.room)
    layouts.set(signature, matches)
    check(matches.length <= 2, '布局重复：' + matches.join('、'))
    check(b.room && outside.every(a=>a.form), '缺少场景定义 ' + p.n)
    for (const a of outside) {
      St.set(a.x, a.y + .002, a.z)
      Op()
      check(Math.abs(pc(a.x,a.y+.24,a.z,1)-a.y)<.075 && penetration(St)<.005, '落点被挡 ' + a.type + ' ' + a.s)
    }
    Eh(p)
    Ji = p.i
    const u = terraces?.[0].x ?? b.hallX
    St.set(p.x+u*Pt(p.a), p.y+.002, p.z-u*ht(p.a))
    Si.KeyW = true
    Zi = -p.a
    let z = 0, visited = false
    for (let tick=0; tick<length*18; tick++) {
      if (terraces) {
        const target = terraces.find(a=>a.z>z+.48) || terraces.at(-1)
        const x = (St.x-p.x)*Pt(p.a)-(St.z-p.z)*ht(p.a)
        Zi = -p.a-Math.atan2(target.x-x, Math.max(1,target.z-z))
      }
      nv(1/120)
      z = (St.x-p.x)*ht(p.a)+(St.z-p.z)*Pt(p.a)
      if (ne.room || ne.curve) visited = true
      if (highGame.fail || z>end+1.2) break
    }
    check(visited && ne===q && !highGame.fail, '绕行失败 ' + b.room)
  }
  for (const p of we.filter(a=>a.travel)) {
    Eh(p)
    Ji = p.i
    ws = .15
    nv(1/120)
    check(flight, '无法启动 ' + p.type)
    for (let tick=0; flight && tick<1100; tick++) nv(1/120)
    check(!flight && ne===p.next && Ji===ne.i, '跨区落点错误 ' + p.type)
  }
  for (let mode=0; mode<3; mode++) {
    Ah(0)
    ie('modes').querySelectorAll('button')[mode].click()
    _n = 'play'
    const b = precincts.find(t=>t.i===4 && t.inside.some(a=>a.room))
    const room = b.inside.find(a=>a.room)
    Ji = b.i
    Eh(b.p)
    St.set(room.x,room.y+.002,room.z+.65)
    nv(1/120)
    const pos = St.clone()
    St.y = highGame.floor-1
    An = null
    for (let j=0; j<75; j++) nv(1/120)
    check(ne===[room,starts[4],starts[0]][mode] && An, '复活错误 ' + courseModes[mode])
    if (!mode) check(St.distanceTo(pos)<.01, '休闲复活偏移')
  }
  return {districts:precincts.length, layouts:layouts.size, bridges:precincts.filter(t=>t.link).length}
}

async function main() {
  const source = fs.readFileSync(path.join(__dirname, '..', '逐风.html'), 'utf8')
  const html = source.replace('}requestAnimationFrame(em);})();', () =>
    '}window.verifyRoute=' + verifyRoute.toString() + ';})();')
  const browser = await chromium.launch({channel:'chrome', args:['--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage()
    await page.route('http://localhost/**', route=>route.fulfill({contentType:'text/html',body:html}))
    await page.goto('http://localhost/')
    console.log(await page.evaluate(()=>window.verifyRoute()))
  } finally {
    await browser.close()
  }
}
main().catch(e=>{ console.error(e); process.exitCode=1 })
