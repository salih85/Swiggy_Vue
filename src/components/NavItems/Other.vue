<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-white animate-slide-in-left">
    <div class="self-start p-4">
      <button class="text-2xl font-light hover:text-gray-600 transition"><router-link to="/" style="color: black;">×</router-link></button>
    </div>

    <div class="w-80 mb-4 search-box">
      <input
        type="text"
        placeholder="Search for area..."
        class="w-full border border-gray-300 rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
      />
    </div>

    <div
      class="w-80 border border-gray-300 rounded-md p-4 flex items-center space-x-3 cursor-pointer hover:bg-gray-50 transition">
      <div>
        <p class="font-semibold">Get current location</p>
        <p class="text-sm text-gray-500">Using GPS</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes slideInLeft {
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-slide-in-left {
  animation: slideInLeft 0.6s ease-out forwards;
  width: 50%;
  margin-left: 40px;
}
.search-box{
    margin-left: 20px;
}
</style>
