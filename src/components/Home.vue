<template>
  <div class="food-carousel">
    <h2>what's on your mind?</h2>

    <div class="food-scroll">
      <div v-for="item in foodItems" :key="item.name" class="food-card">
        <img :src="item.image" :alt="item.name" />
        <p class="items"><router-link :to="'/' + item.name" style="color: black;">{{ item.name }}</router-link></p>
      </div>
    </div>
  </div>

  <hr>

  <div class="restaurants-page">


    <section class="filters">
      <button>Fast Delivery</button>
      <button>New on Swiggy</button>
      <button>Ratings 4.0+</button>
      <button>Pure Veg</button>
      <button>Offers</button>
      <button>₹300–₹600</button>
      <button>Less than ₹300</button>
    </section>
    <section class="restaurant-list">
      <div v-for="(restaurant, index) in restaurants" :key="index" class="restaurant-card">
        <router-link :to="'/' + restaurant.name" style="color: black;">
          <img :src="restaurant.image" :alt="restaurant.name" />
          <div class="offer">{{ restaurant.offer }}</div>
          <div class="details">
            <h3>{{ restaurant.name }}</h3>
            <p class="rating">⭐ {{ restaurant.rating }} • {{ restaurant.time }}</p>
            <p class="cuisine">{{ restaurant.cuisine }}</p>
            <p class="location">{{ restaurant.location }}</p>
          </div>
        </router-link>
      </div>
    </section>
  </div>
  <footer class="footer">
    <div class="footer-main">
      <div class="footer-section logo">
        <img src="../img/swiggy-logo-app-icon.webp" alt="Swiggy Logo" />
        <p>© 2025 Swiggy Limited</p>
      </div>

      <div class="footer-section">
        <h3>Company</h3>
        <ul>
          <li>About Us</li>
          <li>Swiggy Corporate</li>
          <li>Careers</li>
          <li>Team</li>
          <li>Swiggy One</li>
          <li>Swiggy Instamart</li>
          <li>Swiggy Dineout</li>
          <li>Swiggy Genie</li>
          <li>Minis</li>
          <li>Pyng</li>
        </ul>
      </div>

      <div class="footer-section">
        <h3>Contact us</h3>
        <ul>
          <li>Help & Support</li>
          <li>Partner with us</li>
          <li>Ride with us</li>
        </ul>
      </div>

      <div class="footer-section">
        <h3>Available in:</h3>
        <ul>
          <li>Bangalore</li>
          <li>Gurgaon</li>
          <li>Hyderabad</li>
          <li>Delhi</li>
          <li>Mumbai</li>
          <li>Pune</li>
        </ul>
        <select>
          <option>679 cities</option>
        </select>
      </div>

      <div class="footer-section">
        <h3>Life at Swiggy</h3>
        <ul>
          <li>Explore with Swiggy</li>
          <li>Swiggy News</li>
          <li>Snackables</li>
        </ul>
      </div>

      <div class="footer-section">
        <h3>Legal</h3>
        <ul>
          <li>Terms & Conditions</li>
          <li>Cookie Policy</li>
          <li>Privacy Policy</li>
          <li>Investor Relations</li>
        </ul>
      </div>

      <div class="footer-links">
        <h3>Social Links</h3>
        <div class="social-icons">
          <i class="bi bi-linkedin"></i>
          <i class="bi bi-instagram"></i>
          <i class="bi bi-facebook"></i>
          <i class="bi bi-pinterest"></i>
          <i class="bi bi-twitter"></i>
        </div>
      </div>
    </div>
        <div class="footer-top">
      <p>For better experience, download the Swiggy app now</p>
      <div class="app-links">
        <img src="../img/play_store.avif" alt="Google Play" />
        <img src="../img/app_store.avif" alt="App Store" />
      </div>
    </div>
  </footer>
</template>

<script>


export default {
  name: "Restaurants",
  data() {
    return {
       restaurants: [
         {
          name: "DominosPizza",
          rating: "4.5",
          time: "20-25 mins",
          cuisine: "Pizzas,Italian,Pastas,Desserts",
          location: "Kizhakkumpattukara",
          image: "src/img/RestaurentsImg/Dominos.avif",
        },
         {
          name: "KFC",
          rating: "4.4",
          time: "15-20 mins",
          cuisine: "Burgers, Fast Food, Rolls & Wraps",
          location: "Kizhakkumpattukara",
          image: "src/img/RestaurentsImg/KFC.avif",
        },
          {
          name: "ParagonRestaurant",
          rating: "4.1",
          time: "25-30 mins",
          cuisine: "Biryani,Mughlai",
          location: "Ayyanthole",
          image: "src/img/RestaurentsImg/Thalaiva Biriyani.avif",
        },
         {
          name: "KuttichiraBiryaniCenter",
          rating: "4.3",
          time: "25-30 mins",
          cuisine: "Biryani,South Indian",
          location: "Poothole",
          image: "src/img/RestaurentsImg/Josettans.avif",
        },
          {
          name: "PizzaHut",
          rating: "4.5",
          time: "25-30 mins",
          cuisine: "Pizzas",
          location: "poothole",
          image: "src/img/RestaurentsImg/Pizza hut.avif",
        },
        {
          name: "PathansHotel",
          rating: "4.7",
          time: "20-25 mins",
          cuisine: "South Indian, North Indian, Chinese",
          location: "Round South , Thrissur",
          image: "src/img/RestaurentsImg/pathansHotel.avif",
        },
        {
          name: "JoysPalace",
          rating: "4.2",
          time: "10-15 mins",
          cuisine: "Pastas, Desserts, Chinese, Ice Cream",
          location: "Calicut",
          image: "src/img/RestaurentsImg/joyspalace.avif",
        },
        {
          name: "Starbucks",
          rating: "4.5",
          time: "10-15 mins",
          cuisine: "Beverages, Cafe, Snacks, Desserts",
          location: "Calicut university",
          image: "src/img/RestaurentsImg/starbucks.avif",
        },
      
      ],
      foodItems: [
        {
          name: "pothichoru",
          image: "src/img/DishesImg/Pothichoru.avif",
        },
        {
          name: "biriyani",
          image: "src/img/DishesImg/Biryani.avif",
        },
          {
          name: "icecream",
          image: "src/img/DishesImg/icecream.avif",
        },
         {
          name: "kebabs",
          image: "src/img/DishesImg/Kebabs.avif",
        },
        {
          name: "dosa",
          image: "src/img/DishesImg/Dosa.avif",
        },
        {
          name: "idli",
          image: "src/img/DishesImg/Idli.avif",
        },
        {
          name: "shakes",
          image: "src/img/DishesImg/Shake.avif",
        },
        {
          name: "parotta",
          image: "src/img/DishesImg/Parotta.avif",
        },
        {
          name: "vada",
          image: "src/img/DishesImg/Vada.avif",
        },
        {
          name: "burgers",
          image: "src/img/DishesImg/burgers.avif",
        },
         {
          name: "shawarma",
          image: "src/img/DishesImg/shawarma.avif",
        },
        {
          name: "salad",
          image: "src/img/DishesImg/Salad.avif",
        },
       
      ],
    };
  }
};
</script>

<style scoped>

.food-carousel {
  padding: 30px;
}

.food-carousel h2 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
  text-align: left;
}

.food-scroll {
  display: flex;
  overflow-x: auto;
  gap: 32px;
  scrollbar-width: none;
}

.food-scroll::-webkit-scrollbar {
  display: none;
}

.food-card {
  flex: 0 0 auto;
  text-align: center;
  background: transparent; /* no white card */
}

.food-card img {
  width: 140px;      /* Bigger snacks! */
  height: 140px;
  object-fit: cover;
  border-radius: 12px;
}

.items {
  margin-top: 10px;
  font-size: 16px;
  font-weight: 600;
  color: black;
}




.restaurants-page {
  font-family: "Poppins", sans-serif;
  padding: 0 40px;
  background-color: white;
}


.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px; 
  margin: 15px 0 25px 0;
}

.filters button {
  border: none;
  border-radius: 50px; 
  background: #fff8f0; 
  padding: 6px 12px; 
  font-size: 13px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap; 
}

.filters button:hover {
  background-color: #ffedd5; 
  color: #ff6d00;
  transform: translateY(-2px);
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.restaurant-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 25px;
}

h3 {
  font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
}

.restaurant-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  position: relative;
  transition: transform 0.2s ease;
  font-weight: bold;
}

.restaurant-card:hover {
  transform: translateY(-5px);
}

.restaurant-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.offer {
  position: absolute;
  bottom: 150px;
  left: 10px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 20px;
}

.details {
  padding: 10px 15px 20px;
}

.details h3 {
  margin: 5px 0;
  font-size: 1.1rem;
}

.rating {
  font-size: 0.9rem;
  color: #009432;
}

.cuisine,
.location {
  font-size: 0.85rem;
  color: #666;
  margin: 2px 0;
}

.footer {
  background-color: #f6f8f9;
  color: #2d2d2d;
  padding: 40px 80px;
  font-family: "Poppins", sans-serif;
}

.footer-top {
  text-align: center;
  margin-bottom: 30px;
}

.footer-top p {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
}

.app-links img {
  height: 50px;
  margin: 0 10px;
  cursor: pointer;
}

.footer-main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 30px;
  align-items: flex-start;
  border-top: 1px solid #ddd;
  padding-top: 30px;
}

.footer-section h3 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 15px;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section ul li {
  margin-bottom: 8px;
  font-size: 14px;
  color: #555;
  cursor: pointer;
}

.footer-section ul li:hover {
  color: #fc8019;
}

.logo img {
  width: 120px;
  margin-bottom: 10px;
}

.logo p {
  font-size: 14px;
  color: #666;
}

select {
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.footer-links {
  width: 200px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  margin-left: 990px;
}

.social-icons {
  display: flex;
  gap: 10px;
  font-size: 18px;
  color: #555;
}

.social-icons i:hover {
  color: #fc8019;
  cursor: pointer;
}

@media (max-width: 768px) {
  .footer {
    padding: 30px;
  }

  .footer-main {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
