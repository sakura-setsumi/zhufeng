// 仅测试需要 Playwright 和 Chrome，在项目根目录执行 node tests/cloud-route.cjs。
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')

// 将验证函数嵌入页面副本，直接驱动游戏自己的物理循环。发行文件不暴露调试接口。
function verifyRoute() {
  function check(ok, description) {
    if (!ok) throw Error(description)
  }
  // 从实际边界向内退一小段起跳，按真实速度驱动胶囊碰撞和抓边。
  function jumpTest(a,g,run){
    const ang=Math.atan2(g.x-a.x,g.z-a.z),dx=ht(ang),dz=Pt(ang)
    const distance=Math.hypot(a.x-g.x,a.z-g.z)
    let lip=0
    for(let i=0;i<140;i++){
        const k=i*.05
        if(!onCourse(a,a.x+dx*k,a.y-(a.form==='瓦'?.9*Math.abs(ht(ang-a.a)*k)/a.w:0),a.z+dz*k))break
        lip=k
    }
    const [back,sprint,brake]=run
    const along=Math.max(0,lip-back)
    let y=a.y-(a.form==='瓦'?.9*Math.abs(ht(ang-a.a)*along)/a.w:0)
    St.set(a.x+dx*along,y+.003,a.z+dz*along)
    Op()
    const h=pc(St.x,St.y+.31,St.z,.77)
    if(!Number.isFinite(h)||Math.abs(h-y)>.23)return false
    St.y=h+.002
    if(penetration(St)>.018)return false
    Si={KeyW:true,Space:true,ShiftLeft:sprint}
    ne=An=support=a;Zi=-ang;Ji=a.i
    const speed=sprint?11.6:8.95
    gc=dx*speed;xc=dz*speed;Ss=0
    flight=highGame.climb=highGame.aim=null;highGame.flow=highGame.fail=highGame.finale=0;highGame.floor=a.y-10;ws=.14;boostTimer=0
    for(let k=0;k<132;k++){
        const progress=(St.x-a.x)*dx+(St.z-a.z)*dz
        if(St.y<a.y-3.2||progress>distance+3)break
        if(progress>=distance-brake)Si.KeyW=false
        nv(1/120)
        if(ne===g&&An)return true
        if(An&&k>3||highGame.fail)break
    }
    return false
  }
  const runs = [[.78,false,1],[.28,false,.85],[1.46,false,1.3],[.15,false,1],
    [.34,true,1.47],[.86,true,1],[.13,true,1.1],[.16,false,0],[.52,true,0]]
  const layouts = new Map()
  check(starts.length === 10 && shardItems.length === 30 && si.y === 1500, '十境或风羽数量异常')
  check(Math.min(...we.map(p=>p.y)) === -180, '地下高度带异常')
  const market = precincts[0]
  check(market.stops.length === 48 && market.route.length === 34, '鱼市应有 36 个主线节点和 12 个中间落点')
  const counts = {黄:0, 红:0, 紫:0}
  let jumps = 0, walls = 0, rooms = 0
  _n = 'play'
  // 原地起跳、空中改变方向和助跑跳共用距离曲线。
  const savedThird=third
  third=true
  Eh(starts[0])
  const cameraYaw=Zi, cameraPitch=_c
  startJumpPose(10)
  check(!jumpPose.running && jumpPose.armScale===0,'原地起跳不应有最低摆臂')
  An=null
  St.x+=3;Ss=0
  follow(1/60,false)
  check(Math.abs(jumpPose.armScale-.3)<.001,'原地跳后横移三米应有三成摆臂')
  St.x+=4
  follow(1/60,false)
  check(jumpPose.armScale===.6,'六米以上摆臂应封顶')
  Eh(starts[0])
  gc=8
  startJumpPose(10)
  check(jumpPose.running && jumpPose.armScale>0 && jumpPose.armScale<=.6,'助跑摆幅异常')
  Eh(starts[0])
  Si.KeyW=true
  const wheel=deltaY=>yc.dispatchEvent(new WheelEvent('wheel',{deltaY,cancelable:true}))
  wheel(-180)
  $p(210,90,true)
  yc.dispatchEvent(new MouseEvent('contextmenu',{button:2,cancelable:true,bubbles:true}))
  bs.position.set(St.x,St.y+jy,-St.z)
  follow(1/60,false)
  check(orbitCamera.zoom<4.6 && orbitCamera.distance<4.6,'滚轮拉近失败')
  check(Si.KeyW && Zi===cameraYaw && _c===cameraPitch && runner.rotation.y===Zi,'环视改变角色或中断移动')
  check(Math.abs(bs.rotation.y-Zi)>.1 && Math.abs(bs.rotation.x-_c)>.1,'环视没有作用于镜头')
  for(let i=0;i<18;i++)wheel(-160)
  check(orbitCamera.zoom>=1,'拉近限位异常')
  for(let i=0;i<24;i++)wheel(180)
  check(orbitCamera.zoom<=7.5 && orbitCamera.zoom>4.6,'拉远限位异常')
  yc.dispatchEvent(new PointerEvent('pointerdown',{button:1,cancelable:true}))
  check(orbitCamera.zoom===4.6 && orbitCamera.yaw===0 && orbitCamera.pitch===0,'中键复位失败')
  switchView();wheel(-180)
  check(orbitCamera.zoom===4.6,'第一人称滚轮误触发')
  third=savedThird
  Eh(starts[0])
  for (const {grade,path} of market.cuts) {
    const first = path[0], last = path.at(-1)
    const skip = last.marketId-first.marketId-1
    const range = {黄:[1,2], 红:[4,5], 紫:[7,8]}[grade[0]]
    check(range.includes(skip) && first.cut === path[1], grade+' 入口或跳过的节点数量不正确')
    counts[grade[0]]++
    Eh(first)
    Zi = -Math.atan2(first.cut.x-St.x,first.cut.z-St.z)
    check(highTarget(true) === first.next && highTarget() === first.cut, grade+' 主线或朝向识别错误')
    for (let j=1; j<path.length-1; j++) check(path[j].next === path[j+1], grade+' 中途断开')
  }
  check(counts.黄===4 && counts.红===3 && counts.紫===2, '鱼市捷径数量错误')
  // 吊篮后栏和两侧边缘在最高、最低及水平摆幅极值时都不能撞上固定墙檐。
  const basket = market.stops[16]
  Eh(basket)
  for(const hz of [1.43,1.1]) for(let phase=0;phase<8;phase++){
    moveMarket(phase*Math.PI/4/hz)
    const angle = basket.surfaceAngle
    for(const [u,v] of [[-1.26,-1.38],[0,-1.38],[1.26,-1.38],[-1.4,-1.68],[0,0]]){
      St.set(basket.x+u*Pt(angle)+v*ht(angle),basket.y+.002,basket.z-u*ht(angle)+v*Pt(angle))
      Op()
      const all = _h
      _h = all.filter(tree=>tree.m!==basket.rig)
      const overlap = penetration(St)
      _h = all
      check(overlap<.006,'吊篮与相邻墙檐相交 '+phase+' '+u+'/'+v)
    }
  }
  moveMarket(0)
  const zones = precincts.filter(b=>b.chambers)
  const plans = [
    ['水车巷',36,19,41,4,3,2], ['白瀑背洞',37,-40,-17,4,3,4],
    ['环星书阁',37,430,446,3,3,5], ['沉沙神庙',38,-62,-88,3,2,7],
    ['极光观测站',36,131,144,4,2,5], ['潮窟船坞',39,-20,0,4,3,8],
    ['悬寺钟谷',36,260,277,4,3,2], ['倒生根井',38,-156,-180,4,3,4],
    ['天门日轮',44,1480,1500,3,3,13]
  ]
  check(zones.length===9,'核心段数量错误')
  let crossings=0,cutCount=0
  for(const [index,b] of zones.entries()){
    const [name,size,from,to,yellow,red,expected] = plans[index]
    const line=[b.p,...b.route,b.q]
    check(b.i===index+1&&b.room===name&&line.length===size&&b.p.y===from&&b.q.y===to,'路线或海拔不匹配 '+name)
    check(b.chambers.length>=3 && b.chambers.every(([s,e])=>line.slice(s-1,e).every(p=>p.room)),name+' 室内路径缺失')
    const remain={黄:yellow,红:red,紫:2}
    for(const {grade,path} of b.cuts){
      const first=path[0],end=path.at(-1),skip=end.landmarkId-first.landmarkId-1
      check(({黄:[1,2],红:[4,5],紫:[7,8]})[grade[0]].includes(skip),name+grade+' 跨度不正确')
      check(first.cut===path[1] && path.slice(1,-1).every((p,j)=>p.next===path[j+2]),name+grade+' 捷径断开')
      Eh(first)
      Zi=-Math.atan2(first.cut.x-St.x,first.cut.z-St.z)
      check(highTarget(true)===line[first.landmarkId]&&highTarget()===first.cut,name+grade+' 导向不正确')
      remain[grade[0]]--
      cutCount++
    }
    check(Object.values(remain).every(n=>n===0),name+' 捷径数量错误')
    const cross=(x,z,u,v)=>x*v-z*u
    let hits=0
    for(let j=1;j<line.length;j++)for(let k=1;k<j-1;k++){
      const a=line[k-1],b=line[k],c=line[j-1],d=line[j]
      const det=cross(b.u-a.u,b.v-a.v,d.u-c.u,d.v-c.v)
      const s=cross(c.u-a.u,c.v-a.v,d.u-c.u,d.v-c.v)/det
      const t=cross(c.u-a.u,c.v-a.v,b.u-a.u,b.v-a.v)/det
      if(s>0&&s<1&&t>0&&t<1){
        check(Math.abs(Bo(a.y,b.y,s)-Bo(c.y,d.y,t))>4,name+' 错层高度不足 '+k+'/'+j)
        hits++
      }
    }
    check(hits===expected,name+' 错层数不匹配 '+hits)
    crossings+=hits
    Eh(b.p)
    lastMapTime=-1
    drawRadar()
    check(!miniMap.hidden&&mapPen.getImageData(144,144,1,1).data[3]>0,name+' 小地图未绘制玩家')
  }
  _n='menu'
  drawRadar()
  check(miniMap.hidden,'小地图应随菜单隐藏')
  _n='play'
  const mechanisms=marketRigs.filter(m=>m.motion)
  check(mechanisms.length===13,'缺少活动机构')
  for(const rig of mechanisms){
    const [p]=rig.stops
    Eh(p)
    const origin=St.clone(),offset=rig.offset.clone()
    for(const phase of [0,.5,1,1.5,2]){
      moveMarket(phase*Math.PI/rig.motion[0])
      Op()
      const delta=rig.offset.clone().sub(offset)
      const world=origin.clone().add(yn(delta.x,delta.y,-delta.z))
      check(St.distanceTo(world)<.001,p.type+' 未随机构移动')
      const floor=pc(St.x,p.y+.26,St.z,.67)
      check(Math.abs(floor-p.y)<.09&&Sh===rig,p.type+' 碰撞面未随机构移动')
      const pos=St.clone()
      pos.y=floor+.002
      check(penetration(pos)<.008,p.type+' 移动时碰撞异常')
    }
  }
  moveMarket(zo)
  // 在水平投影上求线段交点，再检查相交时脚下的高度差。
  for (const [low,high] of [[13,18],[12,25],[10,26]]) {
    const [a,b] = market.stops.slice(low-1,low+1)
    const [c,d] = market.stops.slice(high-1,high+1)
    const cross = (x,z,u,v)=>x*v-z*u
    const det = cross(b.u-a.u,b.v-a.v,d.u-c.u,d.v-c.v)
    const s = cross(c.u-a.u,c.v-a.v,d.u-c.u,d.v-c.v)/det
    const t = cross(c.u-a.u,c.v-a.v,b.u-a.u,b.v-a.v)/det
    check(s>0 && s<1 && t>0 && t<1 && Bo(c.y,d.y,t)-Bo(a.y,b.y,s)>3.6, '上下交叉错误 '+low)
  }
  for (const b of precincts) {
    const {p,q,route} = b
    const signature = route.map(a=>a.form).join('')
    const matches = layouts.get(signature) || []
    matches.push(b.room)
    layouts.set(signature,matches)
    check(matches.length <= 2, '布局重复 '+matches.join('、'))
    check(b.room && route.length && route.every(a=>a.form), '缺少场景定义 '+p.n)
    rooms += Number(route.some(a=>a.room))
    const main = [p,...route,q]
    for (let j=0; j<main.length-1; j++) {
      const a = main[j]
      check((j ? a.next : p.block.route[0])===main[j+1], '主路断开 '+p.n)
    }
    for (const a of [p,...p.variants,q]) {
      St.set(a.x,a.y+.002,a.z)
      Op()
      const floor = pc(a.x,a.y+.26,a.z,.67)
      St.y = floor+.002
      check(Math.abs(floor-a.y)<.09 && penetration(St)<.007, '落点被挡 '+a.type+' '+a.s)
    }
    Ji = p.i
    Eh(p)
    for (const line of [main,...(b.cuts||[]).map(c=>c.path)]) {
      for (let j=1; j<line.length; j++) {
        const a = line[j-1], g = line[j]
        check(runs.some(t=>jumpTest(a,g,t)), b.room+' 无法跳过 '+a.type+' → '+g.type)
        jumps++
      }
    }
  }
  check(rooms>=64, '缺少室内场景')
  // 在水平方向投射角色的碰撞射线，确认疾走墙和光环分属实体与装饰。
  for (const p of we.filter(a=>a.travel==='wall')) {
    const d = Math.hypot(p.next.x-p.x,p.next.z-p.z)/2
    St.set(p.x+ht(p.a)*d,(p.y+p.next.y)*.5,p.z+Pt(p.a)*d)
    Op()
    const hit = dc(St.x,St.y+1,St.z,yn(Pt(p.a),0,ht(p.a)),3)
    check(hit && hit.distance>1.72 && hit.distance<2.16, '疾走墙缺少实体 '+p.n)
    walls++
  }
  check(walls>0, '未生成疾走墙')
  highGame.finale = 0

  for (const p of we.filter(a=>a.travel)) {
    // 跨区动画直接写入玩家位置，单测启动和落地不能检测中途穿墙。
    for(const lateral of [-4.1,-2,0,2,4.1]){
      for(let step=1;step<160;step++){
        const t=step/160,curve=skyCurve(p,t)
        const offset=aerialOffset(p,t,p.travel==='wall'?Math.min(-.18,lateral):lateral)
        const side=curve.side+offset
        St.set(p.x+curve.along*ht(p.dir)+side*Pt(p.dir),curve.y+skin,p.z+curve.along*Pt(p.dir)-side*ht(p.dir))
        Op()
        check(penetration(St)<.023,(p.place||p.type)+' 转场穿模 '+lateral+' '+step)
      }
    }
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
    const b = precincts.find(t=>t.i===4 && t.route.some(a=>a.room))
    const room = b.route.find(a=>a.room)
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
  // 休闲复活位置要跟随船体漂移。
  journey.mode=0
  Ji=0
  const boat = market.stops[3]
  Eh(boat)
  for(let k=0;k<60;k++)nv(1/120)
  check(ne===boat && journey.checkpoint?.p===boat,'移动甲板无法存档')
  const local = St.clone().sub(yn(boat.x,boat.y,boat.z))
  highFall()
  for(let k=0;k<78;k++)nv(1/120)
  check(ne===boat && An && St.clone().sub(yn(boat.x,boat.y,boat.z)).distanceTo(local)<.04,'移动甲板复活偏移')
  return {districts:precincts.length, layouts:layouts.size, jumps,rooms,walls,marketCuts:counts,realmCuts:cutCount,crossings}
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
