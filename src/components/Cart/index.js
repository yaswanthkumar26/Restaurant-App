import Header from '../Header'
import CartItem from '../CartItem'
import CartContext from '../../context/CartContext'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value
      const showEmptyView = cartList.length === 0

      const onClickRemoveAll = () => {
        removeAllCartItems()
      }

      return (
        <>
          <Header />
          <div className="cart-container">
            {showEmptyView ? (
              <div className="empty-cart-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
                  alt="empty cart"
                  className="empty-cart-image"
                />
                <h1>Your Cart Is Empty</h1>
              </div>
            ) : (
              <div className="cart-content-container">
                <div className="cart-header">
                  <h1>Cart Items</h1>
                  <button
                    type="button"
                    className="remove-all-btn"
                    onClick={onClickRemoveAll}
                  >
                    Remove All
                  </button>
                </div>
                <ul className="cart-list">
                  {cartList.map(eachCartItem => (
                    <CartItem
                      key={eachCartItem.dishId}
                      cartItemDetails={eachCartItem}
                    />
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)

export default Cart
