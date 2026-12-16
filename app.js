const { cloud } = require('./utils/cloud')

try {
  require('@tencent-ai/workbuddy-analytics').init({ applicationId: '__WORKBUDDY_APPLICATION_ID__' });
} catch (_) {}

App({
    globalData: {
        appName: '温可乐健身',
    },

    // 会话缓存：登录/退出后重置，页面 onShow 复用同一 promise
    ensureSession() {
        if (!this.sessionPromise) {
            this.sessionPromise = cloud.auth.getSession()
        }
        return this.sessionPromise
    },
    resetSession() {
        this.sessionPromise = null
    },
});
