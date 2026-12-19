<script setup lang="ts">
import {users} from '../data/users'
import { computed } from 'vue';
import {useRoute,useRouter} from 'vue-router'
const route=useRoute()
const router=useRouter()

const user=computed(()=>{
    const id =Number(route.params.id)
    return users.find(
        user=>user.id===id
    )
})
function goBack(){
    router.back()
}

</script>
<template>
    <v-container>
        <div v-if="user">
            <v-card max-width="600">
                <v-card-title>
                    {{ user.name }}
                </v-card-title>
                <v-card-text>
                    <p>ID: {{ user.id }}</p>
                    <p>Возраст: {{ user.age }}</p>
                    <p>Номер кабинета: {{ user.city}}</p>
                    <p>Время: {{ user.email }}</p>
                    <p>Цель бронирования: {{ user.email }}</p>
                </v-card-text>
                <v-card-actions>
                    <v-btn
                    variant="outlined"
                    @click="goBack">
                        Назад
                    </v-btn>
                    
                </v-card-actions>

            </v-card>
        </div>
        <div v-else>
            <h1>Пользователь не найден</h1>
            <v-btn
                    :to="{name:'users'}" color="primary">
                        К пользователям
                    </v-btn>
        </div>
          
    </v-container>
</template>