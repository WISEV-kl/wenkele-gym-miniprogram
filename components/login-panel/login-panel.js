// 邮箱验证码登录组件：发送与验证是两个动作；验证只使用当前邮箱对应的已发送结果；成功后触发 signedin 事件。
// 依赖 utils/cloud.js 导出的 { cloud }（createMiniProgramWorkBuddyCloud 创建的唯一实例）。

const { cloud } = require('../../utils/cloud');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COUNTDOWN_SECONDS = 60;

Component({
    data: {
        email: '',
        code: '',
        sending: false,
        submitting: false,
        countdown: 0,
        tip: '',
        error: '',
    },

    lifetimes: {
        attached() {
            this.alive = true;
        },
        detached() {
            this.alive = false;
            this.stopCountdown();
        },
    },

    methods: {
        onEmailInput(event) {
            this.setData({ email: event.detail.value, error: '' });
        },

        onCodeInput(event) {
            this.setData({ code: event.detail.value, error: '' });
        },

        async sendCode() {
            if (this.data.sending || this.data.countdown > 0) {
                return;
            }
            const email = (this.data.email || '').trim();
            if (!EMAIL_RE.test(email)) {
                this.setData({ error: '请输入正确的邮箱地址' });
                return;
            }
            this.setData({ sending: true, error: '', tip: '' });
            let sent;
            try {
                sent = await cloud.auth.sendOtp({ email: email });
            } catch (error) {
                sent = { data: null, error: { message: '' } };
            }
            if (this.alive === false) {
                return;
            }
            this.setData({ sending: false });
            if (sent.error) {
                this.setData({ error: sent.error.message || '验证码发送失败，请重试' });
                return;
            }
            this.challenge = {
                email: email,
                verificationId: sent.data.verificationId,
                isExistingUser: sent.data.isExistingUser,
            };
            this.setData({ tip: '验证码已发送，请查收邮件', countdown: COUNTDOWN_SECONDS });
            this.startCountdown();
        },

        async submit() {
            if (this.data.submitting) {
                return;
            }
            const email = (this.data.email || '').trim();
            const code = (this.data.code || '').trim();
            if (!EMAIL_RE.test(email)) {
                this.setData({ error: '请输入正确的邮箱地址' });
                return;
            }
            if (code === '') {
                this.setData({ error: '请输入邮箱收到的验证码' });
                return;
            }
            const pending = this.challenge;
            if (!pending || pending.email !== email) {
                this.setData({ error: '请先获取当前邮箱的验证码' });
                return;
            }
            this.setData({ submitting: true, error: '', tip: '' });
            // 超时兜底：verifyOtp 若卡住，15 秒后自动解除转圈并提示，避免永久 loading
            const TIMEOUT_MS = 15000;
            let timer = null;
            const timeoutPromise = new Promise((resolve) => {
                timer = setTimeout(() => resolve({ data: null, error: { message: '__TIMEOUT__' } }), TIMEOUT_MS);
            });
            let completed;
            try {
                completed = await Promise.race([
                    cloud.auth.verifyOtp({
                        email: pending.email,
                        verificationId: pending.verificationId,
                        isExistingUser: pending.isExistingUser,
                        token: code,
                    }),
                    timeoutPromise,
                ]);
            } catch (error) {
                const em = (error && error.message) || '登录失败';
                try { wx.setStorageSync('wk_login_last_error', 'throw: ' + em) } catch (_) {}
                completed = { data: null, error: { message: em } };
            }
            if (timer) clearTimeout(timer);
            if (this.alive === false) return;
            this.setData({ submitting: false });
            if (completed && completed.error) {
                if (completed.error.message === '__TIMEOUT__') {
                    // 记录诊断：真机若反复超时，多半是 request 合法域名/网络问题
                    try {
                        wx.setStorageSync('wk_login_last_error', 'timeout@' + Date.now() + ' verifyOtp no response in 15s');
                    } catch (_) {}
                    this.setData({ error: '连接超时，请检查网络后直接再点「登录/注册」（验证码仍有效）' });
                } else {
                    this.setData({ error: completed.error.message || '登录失败，请重试' });
                }
                return;
            }
            if (!completed || !completed.data) {
                this.setData({ error: '登录未成功，请重试' });
                return;
            }
            this.challenge = null;
            this.setData({ code: '', tip: '' });
            this.triggerEvent('signedin');
        },

        startCountdown() {
            this.stopCountdown();
            this.countdownTimer = setInterval(() => {
                const next = this.data.countdown - 1;
                if (next <= 0) {
                    this.stopCountdown();
                    this.setData({ countdown: 0 });
                    return;
                }
                this.setData({ countdown: next });
            }, 1000);
        },

        stopCountdown() {
            if (this.countdownTimer) {
                clearInterval(this.countdownTimer);
                this.countdownTimer = null;
            }
        },
    },
});
