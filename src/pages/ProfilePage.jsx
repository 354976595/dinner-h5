import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MOCK_ORDERS, RECHARGE_PACKAGES } from '../mock'
import s from './ProfilePage.module.css'

export default function ProfilePage() {
  const nav = useNavigate()
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{"nickname":"食客"}')
  const [balance, setBalance] = useState('188.00')
  const [orders] = useState(MOCK_ORDERS)
  const [expandedId, setExpandedId] = useState(null)
  const [showRecharge, setShowRecharge] = useState(false)
  const [selectedPkg, setSelectedPkg] = useState(RECHARGE_PACKAGES[1])
  const [recharging, setRecharging] = useState(false)

  const logout = () => {
    if (!window.confirm('确定要退出登录吗？')) return
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    nav('/login')
  }

  const confirmRecharge = () => {
    if (recharging) return
    setRecharging(true)
    setTimeout(() => {
      const added = selectedPkg.amount + selectedPkg.bonus
      setBalance(prev => (parseFloat(prev) + added).toFixed(2))
      setRecharging(false)
      setShowRecharge(false)
      alert(`充值成功，到账 ¥${added}`)
    }, 1200)
  }

  return (
    <div className={s.page}>
      {/* 顶部 */}
      <div className={s.hero}>
        <button className={s.backBtn} onClick={() => nav(-1)}>←</button>
        <div className={s.avatarWrap}><span className={s.avatarEmoji}>👤</span></div>
        <div className={s.userInfo}>
          <span className={s.nickname}>{userInfo.nickname}</span>
          <span className={s.tag}>会员用户</span>
        </div>
        <button className={s.logoutBtn} onClick={logout}>退出</button>
      </div>

      {/* 数据统计 */}
      <div className={s.statsRow}>
        <div className={s.statItem}><span className={s.statVal}>{orders.length}</span><span className={s.statLabel}>历史订单</span></div>
        <div className={s.statDivider} />
        <div className={s.statItem}><span className={s.statVal}>¥288.00</span><span className={s.statLabel}>累计消费</span></div>
        <div className={s.statDivider} />
        <div className={s.statItem}><span className={`${s.statVal} ${s.primary}`}>¥{balance}</span><span className={s.statLabel}>账户余额</span></div>
      </div>

      <div className={s.scroll}>
        {/* 余额卡 */}
        <div className={s.section}>
          <div className={s.secHd}>
            <span className={s.secTitle}>💳 账户余额</span>
            <button className={s.rechargeBtn} onClick={() => setShowRecharge(true)}>立即充值</button>
          </div>
          <div className={s.balanceCard}>
            <div>
              <p className={s.balanceLabel}>可用余额</p>
              <p className={s.balanceAmt}>¥{balance}</p>
            </div>
            <span className={s.balanceTip}>充值享优惠</span>
          </div>
        </div>

        {/* 历史订单 */}
        <div className={s.section}>
          <div className={s.secHd}><span className={s.secTitle}>📋 历史订单</span></div>
          {orders.map(order => (
            <div key={order.orderId} className={s.orderCard}>
              <div className={s.orderHd} onClick={() => setExpandedId(expandedId === order.orderId ? null : order.orderId)}>
                <div className={s.orderHdLeft}>
                  <span className={s.orderNo}>订单号：{order.orderNo}</span>
                  <span className={s.orderTime}>{order.createTime} · {order.tableNo}号桌</span>
                </div>
                <div className={s.orderHdRight}>
                  <span className={`${s.status} ${order.statusCode === 2 ? s.done : s.ing}`}>{order.status}</span>
                  <span className={`${s.arrow} ${expandedId === order.orderId ? s.arrowUp : ''}`}>›</span>
                </div>
              </div>
              <div className={s.orderBrief}>
                <span className={s.briefItems}>{order.items[0].name}等{order.items.length}件</span>
                <span className={s.briefTotal}>¥{order.total}</span>
              </div>
              {expandedId === order.orderId && (
                <div className={s.orderDetail}>
                  <div className={s.detailDivider} />
                  {order.items.map(item => (
                    <div key={item.name} className={s.detailRow}>
                      <span className={s.detailName}>{item.name}</span>
                      <span className={s.detailUnit}>×{item.count}</span>
                      <span className={s.detailPrice}>¥{item.price * item.count}</span>
                    </div>
                  ))}
                  <div className={s.detailTotal}>
                    <span>合计</span>
                    <span className={s.detailTotalVal}>¥{order.total}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 充值弹窗 */}
      {showRecharge && <div className={s.mask} onClick={() => setShowRecharge(false)} />}
      <div className={`${s.rechargePopup} ${showRecharge ? s.popupOpen : ''}`}>
        <div className={s.popupHd}>
          <span className={s.popupTitle}>充值余额</span>
          <button className={s.popupClose} onClick={() => setShowRecharge(false)}>✕</button>
        </div>
        <p className={s.pkgTip}>选择充值金额</p>
        <div className={s.pkgGrid}>
          {RECHARGE_PACKAGES.map(pkg => (
            <div
              key={pkg.id}
              className={`${s.pkgItem} ${selectedPkg?.id === pkg.id ? s.pkgActive : ''}`}
              onClick={() => setSelectedPkg(pkg)}
            >
              <span className={s.pkgLabel}>{pkg.label}</span>
              {pkg.bonus > 0 && <span className={s.pkgBonus}>赠 ¥{pkg.bonus}</span>}
            </div>
          ))}
        </div>
        {selectedPkg && (
          <p className={s.pkgSummary}>实际到账：¥{selectedPkg.amount + selectedPkg.bonus}</p>
        )}
        <button className={`${s.confirmBtn} ${recharging ? s.disabled : ''}`} onClick={confirmRecharge} disabled={recharging}>
          {recharging ? <span className={s.spinner} /> : '确认充值'}
        </button>
      </div>
    </div>
  )
}
