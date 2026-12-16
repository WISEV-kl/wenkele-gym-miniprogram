Page({
    data: {},

    goAdmin() {
        wx.navigateTo({ url: '/pages/admin/admin' })
    },

    goGym() {
        wx.navigateTo({ url: '/pages/gym/gym' })
    },
});
