<template>
  <div class="restaurant-page">

    <div class="breadcrumb">
      <span>Home</span> / <span>Thrissur</span> / <strong>Starbucks Coffee</strong>
    </div>

    <div class="restaurant-header">
      <h1>Starbucks Coffee</h1>

      <div class="restaurant-info">
        <div class="rating">
          ⭐ <strong>4.4</strong> (568 ratings) • ₹400 for two
        </div>
        <div class="cuisine">Beverages,Cafe</div>
        <div class="details">
          <span>📍 Kizhakkumpattukara</span>
          <span>⏱️ 15-20 mins</span>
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
            <p><strong>40% Off Upto ₹80</strong></p>
            <small>USE TRYNEW</small>  
          </div>
        </div>
        <div class="deal-card gray">
          <div class="icon">💳</div>
          <div class="deal-text">
            <p><strong>20% Off Upto ₹50</strong></p>
            <small>USE RUPAYCC100</small>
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
            <p class="item-name">Saffron Latte</p>
            <p class="item-price">₹395</p>
            <p>Made from our Diwali Blend espresso, a signature blonde roast topped steamed milk and finished off with a delicious Saffron Flavoured cream foam with rose crumbs to reel in those Diwali feels. Serving size (ml)/Calories (kcal) - Short (237ml) - 265 kcal, Tall (354ml) - 378 kcal, Grande (473ml) - 459 kcal, Venti (591ml) - 554 kcal. Allergen - Contains Milk, Soy, Wheat.</p>
          </div>
          <div class="item-img">
            <img src="../img/coffee/saffron.avif" alt="coffee" />
            <button class="add-btn">ADD</button>
          </div>
        </div>

        <div class="menu-item">
          <div>
            <p class="item-name">Marigold Oat cold brew</p>
            <p class="item-price">₹400</p>
            <p class="rating">⭐ 4.7</p>
            <p>Starbucks Signature cold brew shaken with oat and condensed milk accentuated with marigold drizzle. Serving size (ml)/Calories (kcal) - Tall (354ml) - 197 kcal, Grande (473ml) - 309 kcal, Venti (591ml) - 336 kcal. Allergen - Contains Milk, Oats.</p>
          </div>
          <div class="item-img">
            <img src="../img/coffee/marigold.avif" alt="coffee" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">Cocoa Cappuccino</p>
            <p class="item-price">₹305</p>
            <p class="rating">⭐ 4.4 (6)</p>
            <p>Crafted with premium espresso, steamed milk, velvety foam, and a touch of bittersweet cocoa for a chocolaty twist! Short (237ml) - 152 kcal / Tall (354ml) - 199 kcal / Grande (473ml) - 316 kcal / Venti (591ml) 411 kcal. Allergens: Contains Milk.</p>
          </div>
          <div class="item-img">
            <img src="../img/coffee/cocoa.avif" alt="coffee" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">Saffron Masala Chai</p>
            <p class="item-price">₹295</p>
            <p class="rating">⭐ 3.1 (4)</p>
            <p>Our Masala Chai gets a glow up with the essence of saffron. Picco (180ml) - 281 kcal/Short (237ml)- 317 kcal. Allergens: Contains Milk, Wheat.</p>
          </div>
          <div class="item-img">
            <img src="../img/coffee/masalachai.avif" alt="coffee" />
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


.breadcrumb {
  color: #888;
  font-size: 14px;
  margin-bottom: 20px;
}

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