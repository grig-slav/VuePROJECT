<script setup lang="ts">
import { useUserStore } from '@/stores/userStore';
import { computed,ref} from 'vue';
import {useRoute,useRouter} from 'vue-router'
const route=useRoute()
const router=useRouter()
const userStore=useUserStore()
const name=ref('')
const age=ref<number | null>(null)
const city=ref('')
const email=ref('')
const cel=ref('')
const cities=[
    
    "Все",
    '11:30',
    '12:00',
    '12:30',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
    '18:30',


]
function addUser(){
    if(
        !name.value||
        age.value===null||
        !city.value||
        !email.value
    ){
        return
    }
    userStore.addUser(
        name.value,
        age.value,
        city.value,
        cel.value,
        email.value
        
    )
    name.value=''
    age.value=null
    city.value=''
    cel.value=''
    email.value=''

}
const filtersUsers=computed(()=>{
    const city=route.query.city
    if(typeof city !=='string'){
        return userStore.getUsersByCity()
    }
    return userStore.getUsersByCity(city)
})
function selectCity(city:string){
    if(city==='Все'){
        router.push({
            name:'users'
        })
        return
    }
    router.push({
        name:'users',
        query:{
            city:city
        }
    })
}
</script>
<template>
    <v-container>
        <h1 class="mb-6">
            Пользователи
        </h1>
        <v-card class="mb-6 pa-4">
            <v-card-title>

                Добавить пользователя
            </v-card-title>
            <v-text-field v-model="name" label="Имя"></v-text-field>
            <v-text-field v-model="age" label="Номер кабинета" type="number"></v-text-field>
            <v-select 
            v-model="city"
            :items="cities.filter(city=>city!=='Все')"
            label="Время"></v-select>
            <v-text-field v-model="cel" label='Цель визита'></v-text-field>
            <v-text-field v-model="email" label="email"></v-text-field>
            <v-btn 
            color="primary"
            @click="addUser">
                Добавить
            </v-btn>
        </v-card>
        <div class="d-flex ga-2 mb-5">
            <v-btn
            v-for="city in cities"
            :key="city"
            @click="selectCity(city)">
                {{ city }}
            </v-btn>
        </div>
        <v-row>
            <v-col
            v-for="user in filtersUsers"
            :key="user.id"
            cols="12"
            md="6"
            lg="4">
            <v-card>
                <v-card-title>
                    {{ user.name }}
                </v-card-title>
                <v-card-text>
                    <p>Возраст: {{ user.age }}</p>
                    <p>Время: {{ user.city}}</p>
                    <p>Цель визита: {{ user.cel}}</p>
                </v-card-text>
                <v-card-actions>
                    <v-btn
                    color="primary"
                    :to="{name:'user',
                        params:{
                            id:user.id
                        }
                    }">
                        Подробнее
                    </v-btn>
                    <v-btn 
                    color="error"
                    @click="userStore.deleteUser(user.id)">
                    Удалить
                </v-btn>
                <v-btn 
                    color="warning"
                    @click="userStore.editUser(user.id,
                        'new name',
                        107,
                        '11:00',
                        'Просто жить',
                        'dfsdf@mail.ru')">
                   Редактировать
                </v-btn>
                </v-card-actions>

            </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>