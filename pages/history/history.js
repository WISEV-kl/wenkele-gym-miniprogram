/**
 * 会员训练历史页：概览（累计/连续/最近）+ 记录列表（按门店）+ 空/错/重试
 */
const { loadHistory, calcStats } = require('../../utils/history')
const { getVisitorId } = require('../../utils/visitor')

Page({
  data: {
    state: 'loading', // loading / ok / empty / error
    stats: { total: 0, streak: 0, lastDate: '' },
    groups: [],      // [{loc, name, items:[...]}]
    error: '',
  },

  onShow() { this.load() },

  async load() {
    this.setData({ state: 'loading' })
    try {
      const records = await loadHistory(getVisitorId())
      if (!records.length) { this.setData({ state: 'empty' }); return }
      const stats = calcStats(records)
      // 按门店分组
      const byLoc = {}
      records.forEach(r => {
        const key = r.locationId || '未知门店'
        ;(byLoc[key] = byLoc[key] || []).push(r)
      })
      const groups = Object.keys(byLoc).map(loc => ({ loc, items: byLoc[loc] }))
      this.setData({ state: 'ok', stats, groups })
    } catch (e) {
      this.setData({ state: 'error', error: (e && e.message) || '加载失败' })
    }
  },

  retry() { this.load() },
  back() { wx.navigateBack() },
})
