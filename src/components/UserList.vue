<script setup>
const users=[
    {
        id:1,
        name:"Aboba",
        age:20
    },
    {
        id:2,
        name:"Aboba1",
        age:22
    },
    {
        id:3,
        name:"Aboba3",
        age:25
    },
]
</script>
<template>
    <div 
    v-for="(user,index) in users"
    :key="user.id">
        <slot 
        :user="user"
        :index="index"
        ></slot>
    </div>
</template>