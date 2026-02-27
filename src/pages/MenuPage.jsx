import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { MENU_TREE } from '../mock'
import s from './MenuPage.module.css'

function initTree() {
  return MENU_TREE.map(cat => ({
    ...cat,
    children: cat.children.map(sub => ({
      ...sub,
      items: sub.items.map(d => ({ ...d, count: 0 })),
    })),
  }))
}

export default function MenuPage() {
  const nav = useNavigate()
  const [tree, setTree] = useState(initTree)
  const [activeFirst, setActiveFirst] = useState(0)
  const [activeSecond, setActiveSecond] = useState(-1)
  const [cart, setCart] = useState({})       // { id: { dish, count } }
  const [cartOpen, setCartOpen] = useState(false)
  const cartCount = Object.values(cart).reduce((s, i) => s + i.count, 0)
  const cartTotal = Object.values(cart).reduce((s, i) => s + i.count * i.dish.price, 0).toFixed(2)

  const updateCart = (dish, delta) => {
    setCart(prev => {
      const next = { ...prev }
      if (!next[dish.id]) next[dish.id] = { dish: { ...dish }, count: 0 }
      next[dish.id] = { ...next[dish.id], count: Math.max(0, next[dish.id].count + delta) }
      if (next[dish.id].count === 0) delete next[dish.id]
      return next
    })
    setTree(prev => prev.map(cat => ({
      ...cat,
      children: cat.children.map(sub => ({
        ...sub,
        items: sub.items.map(d => d.id === dish.id
          ? { ...d, count: Math.max(0, (cart[dish.id]?.count || 0) + delta) }
          : d),
      })),
    })))
  }

  const clearCart = () => {
    setCart({})
    setTree(initTree())
    setCartOpen(false)
  }

  const goOrder = () => {
    if (cartCount === 0) return
    nav('/order', { state: { cart, cartTotal } })
  }

  const curSubs = tree[activeFirst]?.children || []
  const displaySubs = activeSecond === -1 ? curSubs : [curSubs[activeSecond]]

  return (
    <div className={s.page}>
      {/* 顶部栏 */}
      <div className={s.topBar}>
        <span className={s.topTitle}>🍽️ 美味点餐</span>
        <button className={s.profileBtn} onClick={() => nav('/profile')}>👤 我的</button>
      </div>

      <div className={s.body}>
        {/* 左侧一级分类 */}
        <div className={s.leftNav}>
          {tree.map((cat, i) => (
            <div
              key={cat.id}
              className={`${s.leftItem} ${activeFirst === i ? s.leftActive : ''}`}
              onClick={() => { setActiveFirst(i); setActiveSecond(-1) }}
            >
              {cat.name}
            </div>
          ))}
        </div>

        {/* 右侧 */}
        <div className={s.rightPane}>
          {/* 二级标签 */}
          {curSubs.length > 1 && (
            <div className={s.secondNav}>
              <span
                className={`${s.tag} ${activeSecond === -1 ? s.tagActive : ''}`}
                onClick={() => setActiveSecond(-1)}
              >全部</span>
              {curSubs.map((sub, i) => (
                <span
                  key={sub.id}
                  className={`${s.tag} ${activeSecond === i ? s.tagActive : ''}`}
                  onClick={() => setActiveSecond(i)}
                >{sub.name}</span>
              ))}
            </div>
          )}

          {/* 菜品列表 */}
          <div className={s.dishList}>
            {displaySubs.map(sub => (
              <div key={sub.id}>
                <div className={s.subTitle}>{sub.name}</div>
                {sub.items.map(dish => (
                  <div key={dish.id} className={s.dishCard}>
                    <img className={s.dishImg} src={dish.image} alt={dish.name} loading="lazy" />
                    <div className={s.dishInfo}>
                      <p className={s.dishName}>{dish.name}</p>
                      {dish.desc && <p className={s.dishDesc}>{dish.desc}</p>}
                      <div className={s.dishBottom}>
                        <span className={s.price}>¥<b>{dish.price}</b></span>
                        <div className={s.stepper}>
                          {dish.count > 0 && <>
                            <button className={`${s.stepBtn} ${s.minus}`} onClick={() => updateCart(dish, -1)}>−</button>
                            <span className={s.stepNum}>{dish.count}</span>
                          </>}
                          <button className={`${s.stepBtn} ${s.plus}`} onClick={() => updateCart(dish, 1)}>+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
            <div style={{ height: 24 }} />
          </div>
        </div>
      </div>

      {/* 底部购物车栏 */}
      <div className={s.cartBar}>
        <div className={s.cartIconWrap} onClick={() => cartCount > 0 && setCartOpen(true)}>
          <span className={s.cartIcon}>🛒</span>
          {cartCount > 0 && <span className={s.badge}>{cartCount}</span>}
        </div>
        <div className={s.cartInfo} onClick={() => cartCount > 0 && setCartOpen(true)}>
          {cartCount > 0
            ? <span className={s.cartTotal}>¥{cartTotal}</span>
            : <span className={s.cartHint}>未选择菜品</span>
          }
        </div>
        <button className={`${s.submitBtn} ${cartCount === 0 ? s.submitDisabled : ''}`} onClick={goOrder}>
          去结算
        </button>
      </div>

      {/* 购物车弹窗 */}
      {cartOpen && <div className={s.mask} onClick={() => setCartOpen(false)} />}
      <div className={`${s.cartPopup} ${cartOpen ? s.popupOpen : ''}`}>
        <div className={s.popupHeader}>
          <span className={s.popupTitle}>已选菜品</span>
          <button className={s.clearBtn} onClick={clearCart}>清空</button>
        </div>
        <div className={s.cartItems}>
          {Object.values(cart).map(({ dish, count }) => (
            <div key={dish.id} className={s.cartItem}>
              <span className={s.ciName}>{dish.name}</span>
              <div className={s.stepper}>
                <button className={`${s.stepBtn} ${s.minus}`} onClick={() => updateCart(dish, -1)}>−</button>
                <span className={s.stepNum}>{count}</span>
                <button className={`${s.stepBtn} ${s.plus}`} onClick={() => updateCart(dish, 1)}>+</button>
              </div>
              <span className={s.ciPrice}>¥{(dish.price * count).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className={s.popupFooter}>
          <span className={s.popupTotal}>合计：<b className={s.popupPrice}>¥{cartTotal}</b></span>
          <button className={s.popupSubmit} onClick={goOrder}>去结算</button>
        </div>
      </div>
    </div>
  )
}
