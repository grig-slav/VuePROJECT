<script setup lang="ts">
import{ref,computed} from 'vue'
import UserCard from './components/UserCard.vue'

</script>
<template>
  <v-app>
        <v-app-bar>
          <template v-slot:prepend>
            <v-app-bar-nav-icon></v-app-bar-nav-icon>
          </template>

          <v-app-bar-title>MySite</v-app-bar-title>

          <template v-slot:append>
            <v-btn :to="{name:'home'}" variant="text">Главная</v-btn>

            <v-btn :to="{name:'about'}" variant="text">О нас</v-btn>

            <v-btn :to="{name:'contacts'}" variant="text">Контакты</v-btn>
            <v-btn :to="{name:'users'}" variant="text">Пользователи</v-btn>
          </template>
        </v-app-bar>
        <v-main>
          <router-view/>
        </v-main>
        <v-footer border>
          
        </v-footer>
</v-app>

</template>
<style scoped>

</style>
