<template>
  <div class="restaurant-page">

    <div class="breadcrumb">
      <span>Home</span> / <span>Thrissur</span> / <strong>Joys Palace</strong>
    </div>

    <div class="restaurant-header">
      <h1>Joys Palace</h1>

      <div class="restaurant-info">
        <div class="rating">
          ⭐ <strong>4.2</strong> (875 ratings) • ₹500 for two
        </div>
        <div class="cuisine">Pastas,Desserts</div>
        <div class="details">
          <span>📍 Kokkala</span>
          <span>⏱️ 35–40 mins</span>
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
            <p><strong>20% Off Upto ₹50</strong></p>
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
            <p class="item-name">Pal Paratha - Chicken</p>
            <p class="item-price">₹350</p>
            <p>Flaky parottas served in a rich spiced milk curry creating a perfect blend of creamy and savory flavors</p>
          </div>
          <div class="item-img">
            <img src="../img/palaceFoods/pal paratha.avif" alt="ckn" />
            <button class="add-btn">ADD</button>
          </div>
        </div>

        <div class="menu-item">
          <div>
            <p class="item-name">Crumb Fried Chicken</p>
            <p class="item-price">₹378</p>
            <p class="rating">⭐ 4.7</p>
            <p>A crispy and flavorful fried chicken dish that will leave you craving for more.</p>
          </div>
          <div class="item-img">
            <img src="../img/palaceFoods/crumbChicken.avif" alt="ckn" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">Chicken Kondattam</p>
            <p class="item-price">₹352</p>
            <p class="rating">⭐ 4.8</p>
            <p>A flavorful and enticing chicken dish that will satisfy your taste buds with its rich and succulent flavors.</p>
          </div>
          <div class="item-img">
            <img src="../img/palaceFoods/kondattam.avif" alt="ckn" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">Chicken Lollipop Sticks</p>
            <p class="item-price">₹487</p>
            <p class="rating">⭐ 4.1</p>
            <p>Delicious chicken skewers that are sure to satisfy any meat lover's cravings.</p>
          </div>
          <div class="item-img">
            <img src="../img/palaceFoods/lollipop.avif" alt="ckn" />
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