/**
 * T1 门禁：history 统计边界（空/单日/连续/断档/跨月）
 * 用 mock cloud 避免真机依赖；位置模块加载需注入 wx。
 */
const fs = require('fs')
const vm = require('vm')
const path = require('path')
let pass = 0, fail = 0
const assert = (c, m) => { if (c) pass++; else { fail++; console.log('  FAIL:', m) } }

// 只测纯函数：把 history.js 里的 calcStats/localDate/parseSurvey 抽出来（不加载 cloud）
const src = fs.readFileSync(path.join(__dirname, 'utils/history.js'), 'utf8')
const start = src.indexOf('function localDate')
const end = src.indexOf('// 查历史')
const pure = src.slice(start, end)
const ctx = { module: { exports: {} }, console }
vm.createContext(ctx)
vm.runInContext(pure + '\n;module.exports={calcStats,localDate,parseSurvey};', ctx)
const { calcStats, localDate, parseSurvey } = ctx.module.exports

function today(daysAgo) {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return localDate(d)
}

console.log('=== calcStats 边界 ===')
assert(calcStats([]).total === 0, '空数组 total=0')
assert(calcStats([]).streak === 0, '空数组 streak=0')
assert(calcStats([{date:today(0)}]).total === 1, '单条 total=1')
assert(calcStats([{date:today(0)}]).streak === 1, '今天1条 streak=1')
assert(calcStats([{date:today(0)},{date:today(1)}]).streak === 2, '今天+昨天 streak=2')
assert(calcStats([{date:today(0)},{date:today(2)}]).streak === 1, '断档 streak=1')
assert(calcStats([{date:today(3)},{date:today(4)}]).streak === 2, '最近3天前但连着2天 streak=2（从最近训练日算）')
assert(calcStats([{date:today(0)}]).lastDate === today(0), 'lastDate=今天')
assert(calcStats([{date:'2026-12-31'},{date:'2027-01-01'}]).streak >= 0, '跨月不崩')

console.log('=== parseSurvey ===')
assert(parseSurvey('{"injury":"无","experience":"零基础","minutes":"40"}') === '无 · 零基础 · 40', '正常解析')
assert(parseSurvey('') === '', '空字符串')
assert(parseSurvey('bad json') === '', '坏 JSON 不崩')

console.log('\n' + (fail === 0 ? 'ALL CHECKS PASSED' : 'FAILED') + ' — ' + pass + ' passed, ' + fail + ' failed')
process.exit(fail === 0 ? 0 : 1)
