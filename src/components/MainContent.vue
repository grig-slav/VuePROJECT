<script setup>
import UserCard from './UserCard.vue';
import UserInfo from './UserInfo.vue';
import {ref}from 'vue'
const users=ref([
    {
        id:1,
        name:"Aboba",
        age:20,
        active:true
    },
    {
        id:2,
        name:"Aboba2",
        age:22,
        active:true
    },
    {
        id:3,
        name:"Aboba3",
        age:23,
        active:false
    }
])

</script>
<template>
<main>
    <h2>Пользователи</h2>
    <p>
        Список пользователей
    </p>
    <div class="users">
      <UserCard
      v-for="user in users":key="user.id"
      :name="user.name"
      :age="user.age"
      :active="user.active"/>

    </div>
</main>

</template>
<style scoped>
main{
    padding: 15px;
}
.users{
    display: flex;
    gap: 20px;
}
</style>