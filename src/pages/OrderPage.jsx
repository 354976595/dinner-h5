import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import s from './OrderPage.module.css'

export default function OrderPage() {
  const nav = useNavigate()
  const { state } = useLocation()
  const cart = state?.cart || {}
  const cartList = Object.values(cart)
  const cartTotal = cartList.reduce((sum, i) => sum + i.count * i.dish.price, 0).toFixed(2)
  const [remark, setRemark] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [orderNo, setOrderNo] = useState('')

  const submit = () => {
    if (submitting) return
    setSubmitting(true)
    setTimeout(() => {
      const no = 'ORD' + Date.now()
      setOrderNo(no)
      setSubmitting(false)
      setSuccess(true)
    }, 1000)
  }

  if (success) {
    return (
      <div className={s.successPage}>
        <div className={s.successIcon}>✓</div>
        <h2 className={s.successTitle}>下单成功 🎉</h2>
        <p className={s.successDesc}>订单号：{orderNo}</p>
        <p className={s.successDesc}>请稍等，美食即将呈上！</p>
        <button className={s.backBtn} onClick={() => nav('/menu')}>返回菜单</button>
      </div>
    )
  }

  return (
    <div className={s.page}>
      <div className={s.header}>
        <button className={s.backIcon} onClick={() => nav(-1)}>←</button>
        <span className={s.headerTitle}>确认订单</span>
      </div>

      <div className={s.scroll}>
        {/* 菜品明细 */}
        <div className={s.section}>
          <div className={s.sectionTitle}>🍽️ 菜品明细 <span className={s.dishCount}>共{cartList.length}种</span></div>
          {cartList.map(({ dish, count }) => (
            <div key={dish.id} className={s.dishRow}>
              <span className={s.drName}>{dish.name}</span>
              <span className={s.drUnit}>×{count}</span>
              <span className={s.drPrice}>¥{(dish.price * count).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* 备注 */}
        <div className={s.section}>
          <div className={s.sectionTitle}>📝 备注</div>
          <textarea
            className={s.remark}
            placeholder="口味要求、过敏食材等（选填）"
            maxLength={100}
            value={remark}
            onChange={e => setRemark(e.target.value)}
          />
        </div>

        {/* 汇总 */}
        <div className={s.section}>
          <div className={s.summaryRow}>
            <span>菜品小计</span>
            <span>¥{cartTotal}</span>
          </div>
          <div className={s.divider} />
          <div className={`${s.summaryRow} ${s.totalRow}`}>
            <span className={s.totalLabel}>实付金额</span>
            <span className={s.totalVal}>¥{cartTotal}</span>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <div className={s.footer}>
        <div className={s.footerTotal}>
          <span className={s.footerLabel}>合计</span>
          <span className={s.footerPrice}>¥{cartTotal}</span>
        </div>
        <button className={`${s.submitBtn} ${submitting ? s.disabled : ''}`} onClick={submit} disabled={submitting}>
          {submitting ? <span className={s.spinner} /> : '提交订单'}
        </button>
      </div>
    </div>
  )
}
