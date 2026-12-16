/**
 * 健身房匹配引擎（小程序版）
 * 从网页版 gym-catalog-v2 + gym-match-v2 移植，CommonJS；图片用本地路径。
 * 22 个动作来自 gym-actions.json；16→13 类细分器械（已去单杠/壶铃/徒手）。
 */
const ACTIONS = require('./gym-actions.js')

const ITEMS = [
  { key:'bench',        name:'卧推架',       image:'/images/gym/bench-rack-flat-v2.png', group:'力量', desc:'杠铃卧推、上斜卧推' },
  { key:'dumbbell',     name:'哑铃',         image:'/images/gym/dumbbell-v3.png',        group:'力量', desc:'可调节哑铃，也可用水瓶' },
  { key:'smith',        name:'史密斯机',     image:'/images/gym/smith-machine-v3.png',   group:'力量', desc:'固定轨迹，新手友好' },
  { key:'squatRack',    name:'深蹲架/杠铃区', image:'/images/gym/squat-rack-v2.png',      group:'力量', desc:'深蹲、硬拉、杠铃划船、推举' },
  { key:'latPulldown',  name:'高位下拉机',   image:'/images/gym/lat-pulldown-v2.png',    group:'力量', desc:'练背阔肌，不用单杠' },
  { key:'seatedRow',    name:'坐姿划船机',   image:'/images/gym/seated-row-v3.png',      group:'力量', desc:'练中背，脚踏固定' },
  { key:'cable',        name:'绳索龙门架',   image:'/images/gym/cable-crossover-v2.png', group:'力量', desc:'面拉、绳索卷腹、抗旋转' },
  { key:'shoulderPress',name:'坐姿推举机',   image:'/images/gym/shoulder-press-v2.png',  group:'力量', desc:'固定轨迹练肩' },
  { key:'legPress',     name:'腿举机',       image:'/images/gym/leg-press-v4.png',       group:'力量', desc:'练腿臀，保护腰' },
  { key:'legCurl',      name:'腿弯举机',     image:'/images/gym/leg-curl-v2.png',        group:'力量', desc:'练大腿后侧' },
  { key:'rowing',       name:'划船机',       image:'/images/gym/rowing-machine-v2.png',  group:'有氧', desc:'全身有氧，滑轨座椅' },
  { key:'elliptical',   name:'椭圆机',       image:'/images/gym/elliptical-v2.png',      group:'有氧', desc:'低冲击有氧' },
  { key:'stair',        name:'楼梯机',       image:'/images/gym/stair-climber-v3.png',   group:'有氧', desc:'爬楼梯，练下肢耐力' }
]

const ACTION_MAP = {
  '史密斯机卧推（轻重量）': 'smith', '哑铃卧推': 'dumbbell', '杠铃卧推': 'bench', '上斜卧推': 'bench',
  '高位下拉': 'latPulldown', '坐姿划船': 'seatedRow', '杠铃划船': 'squatRack', '硬拉': 'squatRack',
  '腿举机': 'legPress', '杠铃后蹲（Back Squat）': 'squatRack', '罗马尼亚硬拉': 'squatRack',
  '腿弯举': 'legCurl', '坐姿哑铃推举': 'dumbbell', '站姿杠铃推举': 'shoulderPress',
  '侧平举': 'dumbbell', '面拉（Face Pull）': 'cable', '悬垂举腿': 'squatRack',
  '绳索卷腹': 'cable', 'Pallof Press': 'cable', '椭圆机': 'elliptical',
  '划船机': 'rowing', '楼梯机': 'stair'
}

const INJURY_RISK = {
  '腰': /硬拉|早安|龙旗|举腿|体屈|俄罗斯转体|俯身|深蹲|罗马尼亚/,
  '膝': /深蹲|跳跃|跳箱|蹲跳|手枪|弓步|登阶|开合跳|波比|腿举|楼梯/,
  '肩': /倒立|俄挺|臂屈伸|派克|推举|宽距|侧平举/,
  '腕': /倒立|俯卧撑|平板|撑/
}
const DURATION_COUNT = { '20': 3, '40': 5, '60': 7 }

function getItem(key) { return ITEMS.find(i => i.key === key) || null }

function buildPlan(keys, survey) {
  survey = survey || {}
  const injury = survey.injury || '无'
  const novice = survey.experience === '零基础'
  const minutes = String(survey.minutes || '40')
  const set = new Set(keys || [])
  let pool = ACTIONS.filter(a => set.has(ACTION_MAP[a.name]))

  // 伤病拦截
  const safe = pool.filter(a => {
    const re = INJURY_RISK[injury]
    return !(re && re.test(a.name + ' ' + (a.cue||'') + ' ' + (a.target||'')))
  })
  // 新手筛基础动作
  pool = novice ? safe.filter(a => !/rpe\s*[1-3]/i.test(a.progress||'')) : safe
  if (pool.length < 3 && safe.length >= 3) pool = safe

  let fallback = false, notice = ''
  if (pool.length === 0 && safe.length === 0) {
    fallback = true
    pool = ACTIONS.filter(a => ACTION_MAP[a.name] === 'dumbbell')
    notice = '本店器械暂无匹配动作，已为你切换徒手/水瓶可做的动作'
  } else if (injury !== '无') {
    notice = '已避开对' + injury + '部有风险的动作'
  }

  const count = DURATION_COUNT[minutes] || 5
  return {
    hasPlan: pool.length > 0, fallback, notice,
    actions: pool.slice(0, count).map(a => {
      const item = getItem(ACTION_MAP[a.name])
      return {
        name: a.name, target: a.target, sets: a.sets, reps: a.reps,
        rest: a.rest, cue: a.cue, teach: a.teach, progress: a.progress,
        equipmentName: item ? item.name : '', equipmentImg: item ? item.image : '',
        demoKeyword: a.name + ' 动作教学'
      }
    })
  }
}

module.exports = { ITEMS, ACTION_MAP, getItem, buildPlan }
