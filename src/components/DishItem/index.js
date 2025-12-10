import {Component} from 'react'
import CartContext from '../../context/CartContext'

class DishItem extends Component {
  state = {
    quantity: 0,
  }

  onIncreaseQuantity = () => {
    this.setState(prevState => ({quantity: prevState.quantity + 1}))
  }

  onDecreaseQuantity = () => {
    const {quantity} = this.state
    if (quantity > 0) {
      this.setState(prevState => ({quantity: prevState.quantity - 1}))
    }
  }

  renderControllerButton = () => {
    const {quantity} = this.state
    return (
      <div className="controller-container">
        <button
          type="button"
          className="button"
          onClick={this.onDecreaseQuantity}
        >
          -
        </button>
        <p className="quantity">{quantity}</p>
        <button
          type="button"
          className="button"
          onClick={this.onIncreaseQuantity}
        >
          +
        </button>
      </div>
    )
  }

  render() {
    const {dishDetails} = this.props
    const {
      dishName,
      dishPrice,
      dishCurrency,
      dishDescription,
      dishImage,
      dishCalories,
      dishAvailability,
      addonCat,
    } = dishDetails
    const {quantity} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {addCartItem} = value
          const onClickAddToCart = () => {
            addCartItem(dishDetails, quantity)
          }

          return (
            <li className="dish-item-container">
              <div className="dish-details-container">
                <h1 className="dish-name">{dishName}</h1>
                <p className="dish-currency-price">
                  {dishCurrency} {dishPrice}
                </p>
                <p className="dish-description">{dishDescription}</p>
                {dishAvailability ? (
                  <div className="availability-container">
                    {this.renderControllerButton()}
                    {quantity > 0 && (
                      <button
                        type="button"
                        className="add-to-cart-btn"
                        onClick={onClickAddToCart}
                      >
                        ADD TO CART
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="not-available-text">Not available</p>
                )}
                {addonCat.length > 0 && (
                  <p className="addon-text">Customizations available</p>
                )}
              </div>
              <p className="dish-calories">{dishCalories} calories</p>
              <img className="dish-image" alt={dishName} src={dishImage} />
            </li>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default DishItem
