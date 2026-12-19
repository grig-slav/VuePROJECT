import { createWebHistory, createRouter } from 'vue-router'
import HomeViews from '@/views/HomeViews.vue'
import ContactsView from '@/views/ContactsView.vue'
import AboutView from '@/views/AboutView.vue'
import UserView from '@/views/UserView.vue'
import UsersView from '@/views/UsersView.vue'
import ProductsView from '@/views/ProductsView.vue'
const routes = [
    {
        path:'/',
        name:"home",
        component:HomeViews

    },
    {
        path:'/about-us',
        name:"about",
        component:AboutView

    },
    {
        path:'/contacts',
        name:"contacts",
        component:ContactsView

    },
    {
        path:'/users',
        name:"users",
        component:UsersView

    },
    {
        path:'/users/:id',
        name:"user",
        component:UserView

    },
    {
        path:"/products",
        name:'products',
        component:ProductsView
    }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router