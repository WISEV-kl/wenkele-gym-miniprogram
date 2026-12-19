# 会员训练历史 · 验收

## 自动化
- `node test_history.js`（新建）：calcStats 空数组/单条/连续两天/断档重开/跨月，断言累计次数、连续天数、最近日期
- 全量 JS 语法：`for f in app.js utils/*.js pages/*/*.js; do node -c $f; done` → 0 错
- 全量 JSON 合法性：app.json / 页面 json / 组件 json → 0 错
- wxapp-dev check_miniapp_project → 阻断 0

## 人工用户流（预览面板）
1. 会员端输门店码 → 答 3 题 → 出方案（触发打卡写入）
2. 点「我的训练记录」→ 进入历史页
3. 期望：概览显示累计 ≥1、记录列表出现刚训练的那条（日期、门店、动作名）
4. 空态：新访客（清 storage）进入历史页 → 显示"还没有记录"
5. 错误态：断网进入 → 显示错误 + 重试按钮

## Definition of Done
- 规格、代码、测试三者同构（GEB）
- 自动化全绿 + 人工流 3/5 通过（错误态可在预览模拟）
- 提交到 git 并推送
