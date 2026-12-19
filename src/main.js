import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import router from './router'
const pinia = createPinia()
const vuetify=createVuetify({
    components,
    directives,
    theme:{
        defaultTheme:'light'
    }
})

createApp(App).use(vuetify).use(router).use(pinia).mount('#app')
