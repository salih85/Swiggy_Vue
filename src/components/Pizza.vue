<template>
  <div class="restaurant-page">

    <div class="breadcrumb">
      <span>Home</span> / <span>Thrissur</span> / <strong>Pizza Hut</strong>
    </div>

    <div class="restaurant-header">
      <h1>Pizza Hut</h1>

      <div class="restaurant-info">
        <div class="rating">
          ⭐ <strong>4.5</strong> (2.2K+ ratings) • ₹350 for two
        </div>
        <div class="cuisine">pizzas</div>
        <div class="details">
          <span>📍 poothole</span>
          <span>⏱️ 20-25 mins</span>
        </div>
        <div class="offer">🚚 Free delivery on orders above ₹99</div>
      </div>
    </div>

    <div class="deals">
      <h2>Deals for you</h2>
      <div class="deal-cards">
        <div class="deal-card orange">
          <div class="icon">%</div>
          <div class="deal-text">
            <p><strong>30% Off Upto ₹75</strong></p>
            <small>USE TRYNEW</small>
          </div>
        </div>
        <div class="deal-card gray">
          <div class="icon">%</div>
          <div class="deal-text">
            <p><strong>20% Off Upto ₹50</strong></p>
          </div>
        </div>
      </div>
    </div>

    <div class="menu-section">
      <h2>Menu</h2>
      <input type="text" placeholder="Search for dishes" class="search-box" />

      <div class="button">
        <button class="veg">0</button>
        <button class="best"> Bestseller</button>
      </div>

      <div class="category">
        <h3>Chicken Dishes</h3>
        <div class="menu-item">
          <div>
            <p class="item-name">Margherita Ultimate Cheese Pizza</p>
            <p class="item-price">₹244</p>
            <p>Serves 1 | Classic cheese pizza with extra molten cheese and a melty gooey Cheese Crown on the crust, you’ll want to Flip to the Cheese first. (283.9Kcal/100gm). Contains Cereals containing Gluten (Wheat), Soya and Milk & Milk Products</p>
          </div>
          <div class="item-img">
            <img src="../img/pizzaFoods/cheese.avif" alt="Pizza" />
            <button class="add-btn">ADD</button>
          </div>
        </div>

        <div class="menu-item">
          <div>
            <p class="item-name">Tandoori Paneer Ultimate Cheese Pizza</p>
            <p class="item-price">₹375</p>
            <p class="rating">⭐ 3.5(35)</p>
            <p>Serves 1 | Spiced paneer, paprika, onions, capsicum, tandoori sauce, extra molten cheese and a melty gooey cheese crown on the crust, you’ll want to Flip to the Cheese first. (345.4Kcal/100gm). Contains Cereals containing Gluten (Wheat), Soya and Milk & Milk Products.</p>
          </div>
          <div class="item-img">
            <img src="../img/pizzaFoods/paneer.avif" alt="pizza" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">Chicken Sausage Ultimate Cheese Pizza</p>
            <p class="item-price">₹324 - 80% OFF USE FIRSTMEAL</p>
            <p class="rating">⭐ 4.7(98)</p>
            <p>Serves 1 | Chicken sausage, onion, extra molten cheese and a melty gooey Cheese Crown on the crust, you'll want to Flip to the Cheese first. (295Kcal / 100gm). Contains Cereals containing Gluten (Wheat), Soya and Milk & Milk Products.</p>
          </div>
          <div class="item-img">
            <img src="../img/pizzaFoods/chicken.avif" alt="pizza" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">Chicken Tikka Ultimate Cheese Pizza</p>
            <p class="item-price">₹434</p>
            <p>Serves 1 | Tandoori-spiced chicken tikka, onion, tomato, tandoori sauce, extra molten cheese and a melty gooey cheese crown on the crust, you'll want to Flip to the Cheese first. (277.7Kcal / 100gm). Contains Cereals containing Gluten (Wheat), Soya and Milk & Milk Products.</p>
          </div>
          <div class="item-img">
            <img src="../img/pizzaFoods/tikka.avif" alt="pizza" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.restaurant-page {
  font-family: "Poppins", sans-serif;
  color: #222;
  padding: 20px 100px;
  background: #fdf6f0;
}

/* BREADCRUMB */
.breadcrumb {
  color: #888;
  font-size: 14px;
  margin-bottom: 20px;
}

/* HEADER */
.restaurant-header h1 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 15px;
}

.restaurant-info {
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  padding: 25px 30px;
  max-width: 750px;
}

.restaurant-info .rating {
  font-weight: 700;
  color: #f56c42;
  margin-bottom: 8px;
}

.restaurant-info .cuisine {
  font-weight: 600;
  color: #ff4d4d;
  margin-bottom: 8px;
}

.restaurant-info .details span {
  display: inline-block;
  margin-right: 15px;
  font-size: 14px;
}

.restaurant-info .offer {
  margin-top: 10px;
  font-weight: 600;
  color: #ff6600;
}

.deals {
  margin-top: 40px;
}

.deals h2 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
}

.deal-cards {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.deal-card {
  display: flex;
  align-items: center;
  gap: 15px;
  border-radius: 15px;
  padding: 15px 20px;
  width: 260px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  transition: transform 0.2s;
}

.deal-card:hover {
  transform: translateY(-5px);
}

.deal-card.orange {
  border-left: 5px solid #ff6600;
}

.deal-card.gray {
  border-left: 5px solid #ccc;
}

.deal-card .icon {
  font-size: 24px;
  color: #ff6600;
}

.deal-text p {
  margin: 0;
  font-weight: 600;
}

.deal-text small {
  color: #777;
}

.button {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.button button {
  padding: 8px 20px;
  font-weight: 600;
  border-radius: 25px;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.button .veg {
  background: #d2f4d2;
  color: #24a148;
}

.button .veg:hover {
  background: #24a148;
  color: white;
}

.button .best {
  background: #ffdede;
  color: #ff4d4d;
}

.button .best:hover {
  background: #ff4d4d;
  color: white;
}

.search-box {
  width: 100%;
  padding: 12px 20px;
  border-radius: 30px;
  border: 1px solid #ccc;
  text-align: left;
  margin-bottom: 25px;
  font-size: 14px;
}

.category h3 {
  font-size: 20px;
  margin-top: 25px;
  margin-bottom: 15px;
  font-weight: 700;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 15px;
  margin-bottom: 15px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}

.menu-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.15);
}

.item-details {
  max-width: 70%;
}

.item-details .item-name {
  font-weight: 700;
  font-size: 16px;
  margin: 0 0 5px;
}

.item-details .item-price {
  color: #f56c42;
  font-weight: 700;
  margin-bottom: 8px;
}

.item-details .item-desc {
  font-size: 13px;
  color: #555;
}

.item-img {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.item-img img {
  width: 140px;
  height: 100px;
  object-fit: cover;
  border-radius: 15px;
  margin-bottom: 8px;
  transition: transform 0.3s;
}

.item-img img:hover {
  transform: scale(1.05);
}

.add-btn {
  background: linear-gradient(90deg, #24a148, #50d890);
  border: none;
  color: white;
  border-radius: 25px;
  padding: 6px 18px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.add-btn:hover {
  background: linear-gradient(90deg, #50d890, #24a148);
}

</style>