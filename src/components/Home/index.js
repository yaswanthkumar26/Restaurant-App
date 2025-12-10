import {Component} from 'react'
import Header from '../Header'
import DishItem from '../DishItem'

class Home extends Component {
  state = {
    isLoading: true,
    activeCategoryId: '',
    restaurantData: [],
  }

  componentDidMount() {
    this.getRestaurantData()
  }

  getRestaurantData = async () => {
    const apiUrl =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(apiUrl)
    const data = await response.json()
    const updatedData = data[0].table_menu_list.map(each => ({
      menuCategory: each.menu_category,
      menuCategoryId: each.menu_category_id,
      categoryDishes: each.category_dishes.map(eachDish => ({
        dishId: eachDish.dish_id,
        dishName: eachDish.dish_name,
        dishPrice: eachDish.dish_price,
        dishImage: eachDish.dish_image,
        dishCurrency: eachDish.dish_currency,
        dishCalories: eachDish.dish_calories,
        dishDescription: eachDish.dish_description,
        dishAvailability: eachDish.dish_Availability,
        addonCat: eachDish.addonCat,
      })),
    }))

    this.setState({
      restaurantData: updatedData,
      activeCategoryId: updatedData[0].menuCategoryId,
      isLoading: false,
    })
  }

  onUpdateActiveCategory = menuCategoryId => {
    this.setState({activeCategoryId: menuCategoryId})
  }

  renderTabItem = (category, isActive) => (
    <li
      key={category.menuCategoryId}
      className={`tab-item ${isActive ? 'active-tab' : ''}`}
      onClick={() => this.onUpdateActiveCategory(category.menuCategoryId)}
    >
      <button type="button" className="tab-button">
        {category.menuCategory}
      </button>
    </li>
  )

  render() {
    const {isLoading, restaurantData, activeCategoryId} = this.state

    return (
      <>
        <Header />
        <div className="home-container">
          {isLoading ? (
            <div className="spinner">Loading...</div>
          ) : (
            <div className="restaurant-content">
              <ul className="tabs-list">
                {restaurantData.map(each =>
                  this.renderTabItem(
                    each,
                    each.menuCategoryId === activeCategoryId,
                  ),
                )}
              </ul>
              <ul className="dishes-list">
                {restaurantData
                  .find(each => each.menuCategoryId === activeCategoryId)
                  ?.categoryDishes.map(eachDish => (
                    <DishItem key={eachDish.dishId} dishDetails={eachDish} />
                  ))}
              </ul>
            </div>
          )}
        </div>
      </>
    )
  }
}

export default Home
