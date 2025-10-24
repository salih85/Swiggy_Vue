<template>
  <div class="search-page">
    <h1>Hotel Search</h1>

    <input
      v-model="searchQuery"
      type="text"
      placeholder="Search hotels..."
      class="search-bar"
    />

    <ul class="hotel-list">
      <li
        v-for="hotel in filteredHotels"
        :key="hotel"
        class="hotel-item"
      >
        <router-link to="/" style="color: black; text-decoration: none;">
          {{ hotel }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "SearchPage",
  data() {
    return {
      searchQuery: "",
      hotels: [
        "Paragon Restaurant",
        "Kuttichira Biryani Center",
        "Pathans Hotel",
        "Dominoss",
        "Joys Palace",
        "KFC",
        "Star Bucks",
        "Pizza Hut",
       
      ],
    };
  },
  computed: {
    filteredHotels() {
      return this.hotels.filter((hotel) =>
        hotel.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    },
  },
};
</script>

<style scoped>
.search-page {
  max-width: 420px;
  margin: 60px auto;
  font-family: 'Poppins', sans-serif;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

h1 {
  font-size: 26px;
  font-weight: 600;
  color: #111;
  letter-spacing: 0.5px;
}

.search-bar {
  width: 100%;
  padding: 12px 18px 12px 45px;
  border: none;
  border-radius: 12px;
  background: #f3f3f3 url('https://cdn-icons-png.flaticon.com/512/622/622669.png') 14px center no-repeat;
  background-size: 18px;
  font-size: 15px;
  transition: 0.25s ease;
}

.search-bar:focus {
  background-color: #fff;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  outline: none;
}

.hotel-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hotel-item {
  background-color: #fff;
  padding: 14px 18px;
  border-radius: 10px;
  text-align: left;
  font-weight: 500;
  font-size: 15px;
  border: 1px solid #eaeaea;
  transition: 0.25s ease;
}

.hotel-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.07);
}
</style>
