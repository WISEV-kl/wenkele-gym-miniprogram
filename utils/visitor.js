/**
 * 匿名访客标识：本地生成并持久化，用于打卡去重/统计，不登录。
 * 只存本地 storage，换设备是新访客——MVP 阶段可接受。
 */
const KEY = 'wk_visitor_id'

function makeId() {
  const s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 12; i++) out += s.charAt(Math.floor(Math.random() * s.length))
  return 'V' + out
}

function getVisitorId() {
  let id = null
  try { id = wx.getStorageSync(KEY) } catch (e) {}
  if (!id) {
    id = makeId()
    try { wx.setStorageSync(KEY, id) } catch (e) {}
  }
  return id
}

module.exports = { getVisitorId }
