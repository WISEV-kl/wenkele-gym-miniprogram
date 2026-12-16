/**
 * WorkBuddy 云服务客户端（小程序）
 * 用 publicConfig 初始化；wx 经诊断包装，失败请求可读日志。
 * publicConfig 来自 appId wbapp_uyCfrg193XucokHOkUV7cK 的 activate 返回。
 */
const { createMiniProgramWorkBuddyCloud } = require('@tencent-ai/workbuddy-cloud-sdk/miniprogram')
const { createDiagnosticWx } = require('./workbuddy-cloud-diagnostics')

const publicConfig = {
  endpoint: 'https://mp-api.app.workbuddy.host',
  oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
  publishableKey: 'wbpk_uyCfrg193XucokHOkUV7cK_pY612fsojs3ppOD4bN6M1IvOq3yY3Ew3',
  workBuddyOAuthClientId: 'cb_jq6QyEPkOkJXPcpz0JxS_wbapp_uyCfrg193XucokHOkUV7cK'
}

const cloud = createMiniProgramWorkBuddyCloud({
  endpoint: publicConfig.endpoint,
  oauthRelayBaseUrl: publicConfig.oauthRelayBaseUrl,
  publishableKey: publicConfig.publishableKey,
  workBuddyOAuthClientId: publicConfig.workBuddyOAuthClientId,
  wx: createDiagnosticWx(wx)
})

module.exports = { cloud, publicConfig }
