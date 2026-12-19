/**
 * [INPUT]: 本地匿名 visitor_id + 云数据库 workout_logs
 * [OUTPUT]: 会员训练历史的规范化记录 + 统计（累计/连续天数/最近日期）
 * [POS]: 数据层；只读，不改打卡写入、不依赖登录
 * [PROTOCOL]: 规格 specs/2026-12-19-member-history/
 */
const { cloud } = require('./cloud')

// 本地日期 YYYY-MM-DD（不用 toISOString，避免 UTC 偏差）
function localDate(d) {
  const x = d ? new Date(d) : new Date()
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0')
}

// 解析 survey 文本为简短条件标签
function parseSurvey(raw) {
  try {
    const s = JSON.parse(raw || '{}')
    return [s.injury, s.experience, s.minutes].filter(Boolean).join(' · ')
  } catch (e) {
    return ''
  }
}

// 统计：累计次数、连续天数（按自然日往前推）、最近日期
function calcStats(records) {
  const total = records.length
  if (!total) return { total: 0, streak: 0, lastDate: '' }

  const days = new Set(records.map(r => r.date).filter(Boolean))
  const sorted = Array.from(days).sort()
  const lastDate = sorted[sorted.length - 1] || ''

  // 连续天数：从今天或最近训练日往前逐日检查
  let cursor = new Date()
  if (!days.has(localDate(cursor))) {
    cursor = new Date(lastDate + 'T00:00:00')
  }
  let streak = 0
  while (days.has(localDate(cursor))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return { total, streak, lastDate }
}

// 查历史：按 visitor_id 过滤，按时间倒序
async function loadHistory(visitorId) {
  const r = await cloud.database.from('workout_logs').select('*').eq('visitor_id', visitorId)
  if (r.error) throw new Error(r.error.message || '读取失败')
  return (r.data || []).slice().sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')))
    .map(row => ({
      id: row.id,
      locationId: row.location_id,
      date: localDate(row.created_at),
      actions: String(row.action_names || '').split('|').filter(Boolean),
      condition: parseSurvey(row.survey),
    }))
}

module.exports = { loadHistory, calcStats, localDate, parseSurvey }
