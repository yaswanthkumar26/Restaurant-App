import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiOutlineShoppingCart} from 'react-icons/ai'
import CartContext from '../../context/CartContext'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        const cartCount = cartList.length // Unique items count

        return (
          <nav className="nav-header">
            <div className="nav-content">
              <Link to="/">
                <h1 className="website-logo">UNI Resto Cafe</h1>
              </Link>
              <div className="nav-menu">
                <p className="nav-link">My Orders</p>
                <Link to="/cart" className="nav-link">
                  <button
                    type="button"
                    className="cart-icon-button"
                    data-testid="cart"
                  >
                    <AiOutlineShoppingCart size={30} />
                    <span className="cart-count-badge">{cartCount}</span>
                  </button>
                </Link>
                <button
                  type="button"
                  className="logout-desktop-btn"
                  onClick={onClickLogout}
                >
                  Logout
                </button>
              </div>
            </div>
          </nav>
        )
      }}
    </CartContext.Consumer>
  )
}

export default withRouter(Header)
