<template>
    <div class="home">
        <h1>SHAWARMA</h1>
        <h5>Order in deliciously juicy and grilled Shawarmas to curb your cravings!</h5>

        <h3>Restaurants to explore</h3>

        <p v-if="loading">Loading...</p>

        <div v-else class="restaurant-list">
            <div v-for="res in restaurants" :key="res.info.id" class="restaurant-card">
                <img :src="getImage(res.info.cloudinaryImageId)" alt="restaurant" class="restaurant-img" />
                <h2>{{ res.info.name }}</h2>
                <p>{{ res.info.cuisines.join(", ") }}</p>
                <p>⭐ {{ res.info.avgRating }} | {{ res.info.costForTwo }}</p>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            restaurants: [],
            loading: true,
        };
    },

    methods: {
        getImage(id) {
            return `https://media-assets.swiggy.com/swiggy/image/upload/${id}`;
        },
    },

    async mounted() {
        try {
            const res = await fetch(
                "https://www.swiggy.com/dapi/restaurants/list/v5?lat=10.51600&lng=76.21570&collection=80402&tags=layout_Shawarma_Contextual&sortBy=&filters=&type=rcv2&offset=0&page_type=null"
            );
            const data = await res.json();
            console.log(data);

            this.restaurants = data.data.cards
                .filter((c) => c.card.card.info)
                .map((c) => c.card.card);

            console.log(this.restaurants);
        } catch (err) {
            console.error("Fetch error:", err);
        } finally {
            this.loading = false;
        }
    },
};
</script>


<style scoped>
.home {
    padding: 20px;
}

h1 {
    font-weight: bold;
    padding-left: 100px;
}

h5 {
    margin-bottom: 10px;
    padding-left: 100px;
}

h3{
    font-weight: bold;
    padding-left: 100px;
}

h2 {
    font-weight: bold;
}

.restaurant-list {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
    align-items: center;
}

.restaurant-card {
    width: 240px;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.restaurant-img {
    width: 100%;
    height: 140px;
    object-fit: cover;
    border-radius: 8px;
}
</style>
