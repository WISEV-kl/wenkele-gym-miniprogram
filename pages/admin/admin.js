/**
 * 老板端：登录 → 多门店管理 → 器械图片卡片勾选 → 差异保存 → 分享/码 → 数据看板
 * 数据存 WorkBuddy 云服务（本小程序独立 appId）
 * 写操作靠 RLS owner_id = auth.uid() 隔离
 */
const { cloud } = require('../../utils/cloud')
const { ITEMS } = require('../../utils/gym-engine')

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < 6; i++) s += chars.charAt(Math.floor(Math.random() * chars.length))
  return s
}

Page({
  data: {
    authState: 'checking',
    shopName: '',
    shops: [],
    currentShop: null,
    shopCode: '',
    groups: [],
    saving: false,
    msg: '',
    codeCopied: false,
    stats: { total: 0, today: 0, visitors: 0, topActions: [] },
  },

  onLoad() { this.buildGroups([]) },
  onShow() { this.restore() },

  async restore() {
    this.setData({ authState: 'checking' })
    try {
      const res = await getApp().ensureSession()
      if (res && res.error) throw new Error(res.error.message || 'no session')
      // SDK getSession 返回 {data: session, error}——data 本身就是 session，不是 data.session
      const session = res && res.data
      if (!session || typeof session !== 'object' || Object.keys(session).length === 0) {
        getApp().resetSession()
        this.setData({ authState: 'signed-out' })
        return
      }
      this.setData({ authState: 'signed-in' })
      await this.loadMyShops()
    } catch (e) {
      getApp().resetSession()
      this.setData({ authState: 'signed-out' })
    }
  },

  onSignedIn() { getApp().resetSession(); this.restore() },

  buildGroups(keys) {
    const picked = {}
    ;(keys || []).forEach(k => { picked[k] = true })
    const groups = []
    ;['力量', '有氧'].forEach(g => {
      const items = ITEMS.filter(i => i.group === g).map(i => ({
        key: i.key, name: i.name, image: i.image, desc: i.desc, checked: !!picked[i.key],
      }))
      if (items.length) groups.push({ group: g, items })
    })
    this.setData({ groups })
  },

  // 查我拥有的全部门店（RLS 按 owner 过滤），默认选最新一家
  async loadMyShops(preferId) {
    const r = await cloud.database.from('gym_locations').select('*')
    if (r.error) { this.setData({ msg: '读取门店失败：' + r.error.message }); return }
    // SDK 无 order，JS 端按创建时间倒序（新店在前）
    const shops = (r.data || []).slice().sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')))
    const target = (preferId && shops.find(s => s.id === preferId)) || shops[0] || null
    this.setData({
      shops, currentShop: target,
      shopCode: target ? target.id : '',
      shopName: target ? (target.name || '') : '',
    })
    if (target) {
      await this.loadEquip(target.id)
      await this.loadStats(target.id)
    } else {
      this.buildGroups([])
      this.setData({ stats: { total: 0, today: 0, visitors: 0, topActions: [] } })
    }
  },

  async loadEquip(loc) {
    const eq = await cloud.database.from('gym_equipment').select('equipment_key').eq('location_id', loc)
    if (eq.error) { this.setData({ msg: '读取器械失败：' + eq.error.message }); return }
    this.buildGroups((eq.data || []).map(e => e.equipment_key))
  },

  // 数据看板：总次数、今日次数、独立访客、热门动作 top3
  async loadStats(loc) {
    const r = await cloud.database.from('workout_logs').select('visitor_id,action_names,created_at').eq('location_id', loc)
    if (r.error || !r.data) return
    const logs = r.data
    // 用本地日期，避免 UTC 时区把中国凌晨算成昨天
    const d = new Date()
    const today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
    const visitors = new Set(logs.map(l => l.visitor_id)).size
    const todayCount = logs.filter(l => {
      if (!l.created_at) return false
      const t = new Date(l.created_at)
      return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0') === today
    }).length
    const counter = {}
    logs.forEach(l => (l.action_names || '').split('|').filter(Boolean).forEach(a => { counter[a] = (counter[a] || 0) + 1 }))
    const topActions = Object.keys(counter).map(k => ({ name: k, n: counter[k] }))
      .sort((a, b) => b.n - a.n).slice(0, 3)
    this.setData({ stats: { total: logs.length, today: todayCount, visitors, topActions } })
  },

  switchShop(e) { this.loadMyShops(e.currentTarget.dataset.id) },

  onNameInput(e) { this.setData({ shopName: e.detail.value }) },

  async createShop() {
    const name = (this.data.shopName || '').trim()
    if (!name) { this.setData({ msg: '请先填门店名称' }); return }
    const code = makeCode()
    const r = await cloud.database.from('gym_locations').insert({ id: code, name: name }).select()
    if (r.error || !r.data || !r.data.length) {
      this.setData({ msg: '创建失败：' + (r.error ? r.error.message : '无权限') })
      return
    }
    this.setData({ shopName: '', msg: '已创建「' + name + '」，码：' + code })
    await this.loadMyShops(code)
  },

  async renameShop() {
    const name = (this.data.shopName || '').trim()
    if (!name || !this.data.currentShop) return
    const r = await cloud.database.from('gym_locations').update({ name: name }).eq('id', this.data.currentShop.id).select()
    if (r.error || !r.data || !r.data.length) { this.setData({ msg: '改名失败：' + (r.error ? r.error.message : '无权限') }); return }
    this.setData({ msg: '已改名为「' + name + '」' })
    await this.loadMyShops(this.data.currentShop.id)
  },

  async rotateCode() {
    if (!this.data.currentShop) return
    const code = makeCode()
    const old = this.data.currentShop.id
    const r = await cloud.database.from('gym_locations').update({ id: code }).eq('id', old).select()
    if (r.error || !r.data || !r.data.length) { this.setData({ msg: '换码失败：' + (r.error ? r.error.message : '无权限') }); return }
    await cloud.database.from('gym_equipment').update({ location_id: code }).eq('location_id', old)
    await cloud.database.from('workout_logs').update({ location_id: code }).eq('location_id', old)
    this.setData({ msg: '新码：' + code + '（旧码已作废）' })
    await this.loadMyShops(code)
  },

  async deleteShop() {
    if (!this.data.currentShop) return
    const id = this.data.currentShop.id
    await cloud.database.from('gym_equipment').delete().eq('location_id', id)
    await cloud.database.from('workout_logs').delete().eq('location_id', id)
    const r = await cloud.database.from('gym_locations').delete().eq('id', id)
    if (r.error) { this.setData({ msg: '删除失败：' + r.error.message }); return }
    this.setData({ msg: '门店已删除' })
    await this.loadMyShops()
  },

  toggleEquip(e) {
    const key = e.currentTarget.dataset.key
    const groups = this.data.groups.map(g => ({
      group: g.group,
      items: g.items.map(i => i.key === key ? Object.assign({}, i, { checked: !i.checked }) : i),
    }))
    this.setData({ groups })
  },

  // 差异保存：只删取消的、只加新勾的，不动没变的——避免先全删后插入失败丢数据
  async saveEquip() {
    if (!this.data.currentShop) { this.setData({ msg: '请先创建门店' }); return }
    if (this.data.saving) return
    this.setData({ saving: true })
    const code = this.data.currentShop.id

    const wanted = new Set()
    this.data.groups.forEach(g => g.items.forEach(i => { if (i.checked) wanted.add(i.key) }))

    const cur = await cloud.database.from('gym_equipment').select('id,equipment_key').eq('location_id', code)
    if (cur.error) { this.setData({ saving: false, msg: '读取现有器械失败：' + cur.error.message }); return }
    const existing = cur.data || []
    const existingKeys = new Set(existing.map(e => e.equipment_key))
    const toDeleteIds = existing.filter(e => !wanted.has(e.equipment_key)).map(e => e.id)
    const toAdd = Array.from(wanted).filter(k => !existingKeys.has(k))

    // 先加后删：即便删失败也只是多留几项，不会丢用户想要的器械
    if (toAdd.length) {
      const rows = toAdd.map(k => ({ location_id: code, equipment_key: k, qty: 1 }))
      const ins = await cloud.database.from('gym_equipment').insert(rows).select()
      if (ins.error || !ins.data || !ins.data.length) {
        this.setData({ saving: false, msg: '保存失败：' + (ins.error ? ins.error.message : '无权限') })
        return
      }
    }
    if (toDeleteIds.length) {
      const del = await cloud.database.from('gym_equipment').delete().in('id', toDeleteIds)
      if (del.error) { this.setData({ saving: false, msg: '部分取消未生效：' + del.error.message }); return }
    }
    this.setData({ saving: false, msg: '已保存：新增 ' + toAdd.length + ' 项，移除 ' + toDeleteIds.length + ' 项' })
    await this.loadEquip(code)
  },

  copyCode() {
    if (!this.data.shopCode) return
    // 预览模拟器可能没有 setClipboardData；真机有。加兜底避免报错
    if (typeof wx.setClipboardData !== 'function') {
      this.setData({ msg: '预览环境不支持复制，请长按门店码手动复制' })
      return
    }
    wx.setClipboardData({
      data: this.data.shopCode,
      success: () => this.setData({ codeCopied: true }),
      fail: () => this.setData({ msg: '复制失败，请长按门店码手动复制' }),
    })
  },

  goGym() { wx.navigateTo({ url: '/pages/gym/gym?loc=' + this.data.shopCode }) },

  onShareAppMessage() {
    return {
      title: (this.data.currentShop ? this.data.currentShop.name : '温可乐健身') + ' · 查今日训练',
      path: '/pages/gym/gym?loc=' + this.data.shopCode,
    }
  },
})
