/**
 * 会员端：门店码进店 → 3题问卷 → 动作卡（带器械图）+ 教学外链提示
 * 扫码进入时 scene/loc 带门店码；也支持手动输入。
 */
const { cloud } = require('../../utils/cloud')
const { buildPlan } = require('../../utils/gym-engine')
const { getVisitorId } = require('../../utils/visitor')

const LAST_LOC_KEY = 'wk_last_loc'

Page({
  data: {
    step: 'enter',        // enter / survey / result
    loc: '',
    shopName: '',
    error: '',
    injuryIndex: 0,
    expIndex: 0,
    minIndex: 1,
    injuries: ['无', '腰', '膝', '肩', '腕'],
    experiences: ['零基础', '练过'],
    minutes: ['20', '40', '60'],
    plan: null,
  },

  onLoad(query) {
    // 分享卡片/小程序码进来：query.loc 或 query.scene
    let loc = query.loc || ''
    if (!loc && query.scene) {
      try { loc = decodeURIComponent(query.scene) } catch (e) { loc = query.scene }
    }
    if (loc) {
      this.setData({ loc: loc })
      this.enterShop(loc)
    } else {
      // 没带参：预填上次进过的门店码，少打一次
      let last = ''
      try { last = wx.getStorageSync(LAST_LOC_KEY) || '' } catch (e) {}
      if (last) this.setData({ loc: last })
    }
  },

  onLocInput(e) { this.setData({ loc: e.detail.value.trim().toUpperCase() }) },

  async enterShop(code) {
    const loc = code || this.data.loc
    if (!loc) { this.setData({ error: '请输入门店码' }); return }
    this.setData({ error: '' })
    const r = await cloud.database.from('gym_locations').select('*').eq('id', loc)
    const shop = r.data && r.data[0]
    if (r.error || !shop) { this.setData({ error: '门店码不对，请核对后重试' }); return }
    const eq = await cloud.database.from('gym_equipment').select('equipment_key').eq('location_id', loc)
    if (eq.error) { this.setData({ error: '读取器械失败：' + eq.error.message }); return }
    const keys = (eq.data || []).map(e => e.equipment_key)
    this._keys = keys
    try { wx.setStorageSync(LAST_LOC_KEY, loc) } catch (e) {}
    this.setData({ shopName: shop.name || '', loc: loc, step: 'survey' })
  },

  pickInjury(e) { this.setData({ injuryIndex: Number(e.currentTarget.dataset.i) }) },
  pickExp(e) { this.setData({ expIndex: Number(e.currentTarget.dataset.i) }) },
  pickMin(e) { this.setData({ minIndex: Number(e.currentTarget.dataset.i) }) },

  makePlan() {
    const d = this.data
    const survey = {
      injury: d.injuries[d.injuryIndex],
      experience: d.experiences[d.expIndex],
      minutes: d.minutes[d.minIndex],
    }
    const plan = buildPlan(this._keys || [], survey)
    this.setData({ plan: plan, step: 'result' })
    wx.pageScrollTo({ scrollTop: 0 })
    // 打卡日志：异步写入，失败不影响用户看方案
    this.logWorkout(plan, survey)
  },

  async logWorkout(plan, survey) {
    if (!plan.hasPlan) return
    try {
      await cloud.database.from('workout_logs').insert({
        location_id: this.data.loc,
        visitor_id: getVisitorId(),
        action_names: plan.actions.map(a => a.name).join('|'),
        survey: JSON.stringify(survey),
      })
    } catch (e) {
      // 打卡失败静默，不打扰用户
    }
  },

  back() { this.setData({ step: 'enter', plan: null }) },

  goHistory() { wx.navigateTo({ url: '/pages/history/history' }) },

  // 教学视频：小程序不能开外链，复制关键词让用户去搜索
  copyDemo(e) {
    const kw = e.currentTarget.dataset.kw
    if (typeof wx.setClipboardData !== 'function') {
      wx.showToast({ title: '预览环境不支持复制', icon: 'none' })
      return
    }
    wx.setClipboardData({ data: kw, fail: () => wx.showToast({ title: '复制失败', icon: 'none' }) })
  },

  // 分享门店给朋友：朋友点开直达本店
  onShareAppMessage() {
    return {
      title: this.data.shopName ? this.data.shopName + ' · 今日训练' : '查今日训练',
      path: '/pages/gym/gym?loc=' + this.data.loc,
    }
  },
})
