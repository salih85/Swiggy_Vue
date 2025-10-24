import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import App from './App.vue'
import Home from './components/Home.vue'
import SearchBar from './components/NavItems/SearchBar.vue'
import Other from './components/NavItems/Other.vue'
import Signup from './components/NavItems/Signup.vue'
import Pothichoru from './components/suggestions/pothichoru.vue'
import Dosa from './components/suggestions/dosa.vue'
import Idli from './components/suggestions/idli.vue'
import Biriyani from './components/suggestions/biriyani.vue'
import Shakes from './components/suggestions/shakes.vue'
import Parotta from './components/suggestions/parotta.vue'
import Shawarma from './components/suggestions/shawarma.vue'
import Burgers from './components/suggestions/burgers.vue'
import Kebabs from './components/suggestions/kebabs.vue'
import Salad from './components/suggestions/salad.vue'
import Icecream from './components/suggestions/icecream.vue'
import Vada from './components/suggestions/vada.vue'
import PathansHotel from './components/PathansHotel.vue'
import JoysPalace from './components/JoysPalace.vue'
import Starbucks from './components/suggestions/Starbucks.vue'
import Kfc from './components/Kfc.vue'
import Dominoss from './components/Dominoss.vue'
import Thalaiva from './components/Paragon Restaurant.vue'
import Josettans from './components/Kuttichira Biryani Center.vue'
import Pizza from './components/Pizza.vue'


const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/other',
    name: 'other',
    component:Other ,
  },
{
  path: '/search',
  name: 'search',
  component: SearchBar,
},

{
  path: '/signup',
  name: 'signup',
  component: Signup,
},

  {
    path: '/PathansHotel',
    name: 'PathansHotel',
    component: PathansHotel
  },
  {
    path: '/JoysPalace',
    name: 'JoysPalace',
    component: JoysPalace
  },
  {
    path: '/Starbucks',
    name: 'Starbucks',
    component: Starbucks
  },
  {
    path: '/KFC',
    name: 'KFC',
    component: Kfc
  },
  {
    path: '/DominosPizza',
    name: 'dominosPizza',
    component: Dominoss
  },
  {
    path: '/ParagonRestaurant',
    name: 'ParagonRestaurant',
    component: Thalaiva
  },
  {
    path: '/KuttichiraBiryaniCenter',
    name: 'KuttichiraBiryaniCenter',
    component: Josettans
  },
  {
    path: '/PizzaHut',
    name: 'PizzaHut',
    component: Pizza
  },
  {
    path: '/pothichoru',
    name: 'Pothichoru',
    component: Pothichoru,
  },
  {
    path: '/dosa',
    name: 'dosa',
    component: Dosa,
  },
  {
    path: '/idli',
    name: 'idli',
    component: Idli,
  },
  {
    path: '/biriyani',
    name: 'biriyani',
    component: Biriyani,
  },
  {
    path: '/shakes',
    name: 'shakes',
    component: Shakes,
  },
  {
    path: '/parotta',
    name: 'parotta',
    component: Parotta,
  },
  {
    path: '/shawarma',
    name: 'shawarma',
    component: Shawarma,
  },
  {
    path: '/vada',
    name: 'vada',
    component: Vada,
  },
  {
    path: '/burgers',
    name: 'burger',
    component: Burgers,
  },
  {
    path: '/kebabs',
    name: 'kebabs',
    component: Kebabs,
  },
  {
    path: '/salad',
    name: 'salad',
    component: Salad,
  },
  {
    path: '/icecream',
    name: 'icecream',
    component: Icecream,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

const app = createApp(App)
app.use(router)
app.mount('#app');