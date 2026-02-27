import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import s from './LoginPage.module.css'

export default function LoginPage() {
  const nav = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPwd, setShowPwd] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.username.trim()) e.username = '请输入用户名'
    if (!form.password) e.password = '请输入密码'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    setErrors(p => ({ ...p, [name]: '' }))
  }

  const handleLogin = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem('token', 'mock-token-123456')
      localStorage.setItem('userInfo', JSON.stringify({ nickname: form.username.trim() }))
      setLoading(false)
      nav('/menu')
    }, 800)
  }

  const handleWxLogin = () => {
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem('token', 'mock-wx-token')
      localStorage.setItem('userInfo', JSON.stringify({ nickname: '微信用户' }))
      setLoading(false)
      nav('/menu')
    }, 800)
  }

  return (
    <div className={s.page}>
      <div className={s.hero}>
        <div className={s.heroIcon}>🍽️</div>
        <h1 className={s.heroTitle}>美味点餐</h1>
        <p className={s.heroSub}>快速点餐，美食即达</p>
      </div>

      <div className={s.card}>
        <div className={s.field}>
          <span className={s.fieldIcon}>👤</span>
          <input
            className={s.input}
            name="username"
            placeholder="请输入用户名"
            value={form.username}
            onChange={handleChange}
            maxLength={30}
          />
        </div>
        {errors.username && <p className={s.errMsg}>{errors.username}</p>}

        <div className={s.field}>
          <span className={s.fieldIcon}>🔒</span>
          <input
            className={s.input}
            name="password"
            type={showPwd ? 'text' : 'password'}
            placeholder="请输入密码"
            value={form.password}
            onChange={handleChange}
            maxLength={30}
          />
          <button className={s.eyeBtn} onClick={() => setShowPwd(v => !v)}>
            {showPwd ? '🙈' : '👁️'}
          </button>
        </div>
        {errors.password && <p className={s.errMsg}>{errors.password}</p>}

        <button className={s.btnLogin} onClick={handleLogin} disabled={loading}>
          {loading ? <span className={s.spinner} /> : '立即登录'}
        </button>
      </div>

      <div className={s.divider}><span>或</span></div>

      <button className={s.btnWx} onClick={handleWxLogin} disabled={loading}>
        <span>💬</span> 微信一键登录
      </button>
    </div>
  )
}
