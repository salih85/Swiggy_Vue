<template>
  <div class="restaurant-page">

    <div class="breadcrumb">
      <span>Home</span> / <span>Thrissur</span> / <strong>Paragon Restaurant</strong>
    </div>

    <div class="restaurant-header">
      <h1>Paragon Restaurant</h1>

      <div class="restaurant-info">
        <div class="rating">
          ⭐ <strong>4.1</strong> (307 ratings) • ₹400 for two
        </div>
        <div class="cuisine">Biriyani,Mughlai</div>
        <div class="details">
          <span>📍 Ayyanthole</span>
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
            <p class="item-name">Spice Rasigan Pepper Chicken Biryani Bowl</p>
            <p class="item-price">₹159</p>
            <p>Pepper chicken. Masala heat. For every spice rasigan out there. (Energy: 930KCal, Carbohydrates: 52gm, Proteins: 25gm, Fats: 67gm, Sodium: 13209mg)</p>
          </div>
          <div class="item-img">
            <img src="../img/thalaivaFoods/pepper.avif" alt="biriyani" />
            <button class="add-btn">ADD</button>
          </div>
        </div>

        <div class="menu-item">
          <div>
            <p class="item-name">Mushroom Biryani (Serves 1 - 530 gms)</p>
            <p class="item-price">₹199</p>
            <p class="rating">⭐ 4.5</p>
            <p>This dish combines tender mushroom chunks, fragrant basmati rice, and a bold blend of spices for a hearty vegetarian biryani. A rich yet satisfying meal, perfect for a light eater. (Energy: 716KCal, Carbohydrates: 76gm, Proteins: 18gm, Fats: 32gm, Sodium: 13609mg)</p>
          </div>
          <div class="item-img">
            <img src="../img/ThalaivaFoods/mushroom.avif" alt="biriyani" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">OG Thalaiva Chicken Biryani (Boneless) (Serves 1 - 530gms)</p>
            <p class="item-price">₹199</p>
            <p class="rating">⭐ 4.7(8)</p>
            <p>(350 gms Rice, 125 gms Boneless Chicken, 1 Egg) Boneless Chicken. Dum cooked. Full-on Thalaiva flavour. (Energy: 862KCal, Carbohydrates: 63gm, Proteins: 35gm, Fats: 50gm, Sodium: 13415mg)</p>
          </div>
          <div class="item-img">
            <img src="../img/ThalaivaFoods/cb.avif" alt="biriyani" />
            <button class="add-btn">ADD</button>
          </div>
        </div>
        <div class="menu-item">
          <div>
            <p class="item-name">Massu Legend Mutton Biryani (Boneless) (Serves 1 - 530gms)</p>
            <p class="item-price">₹349</p>
            <p>(350 gms Rice, 125 gms Boneless Mutton, 1 Egg) Boneless Mutton. Fiery Masala. Pure mass-u appeal. (Energy: 883KCal, Carbohydrates: 72gm, Proteins: 37gm, Fats: 47gm, Sodium: 13415mg)</p>
          </div>
          <div class="item-img">
            <img src="../img/ThalaivaFoods/mb.avif" alt="biriyani" />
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