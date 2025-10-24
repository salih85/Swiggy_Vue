<template>
  <div>
    <Navbar />
    <SearchBar />

    <router-view />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'

export default {
  name: 'App',
  components: {
    Navbar,
  },
}
</script>

<style>
body {
  margin: 0;
   overflow-x: hidden;
  font-family: 'Poppins', sans-serif;
}
</style>
