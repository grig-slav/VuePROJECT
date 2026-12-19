import { defineStore } from "pinia"
import {ref,computed} from 'vue'
export const useUserStore=defineStore('user',()=>{

    const users=ref([
        {
        id:1,
        name:"Bobb",
        age:104,
        city:"13:00",
        cel:"Поменьше пожить",
        email:"bob@mail.ru"
        },
        {
            id:2,
            name:"Aboba",
            age:102,
            city:"12:30",
            cel:"Подльше пожить",
            email:"aboba@mail.ru"
            },
            {
                id:3,
                name:"Вася",
                age:102,
                city:"16:00",
                cel:"Подльше пожить",
                email:"vasya@mail.ru"
                },
    ])
    const getUsersByCity=computed(()=>{
        return(city?:string)=>{
            if(!city){
                return users.value
            }
            return users.value.filter(
                user=>user.city===city
            )
        }
        
    })
    function addUser(
        name:string,
        age:number,
        city:string,
        cel:string,
        email:string
    ){
        users.value.push({
            id:Date.now(),
            name,
            age,
            city,
            cel,
            email
        })
    }
    function deleteUser(id:number){
        users.value=users.value.filter(
            user=>user.id!==id
        )
    }
    function editUser(
        id:number,
        name:string,
        age:number,
        city:string,
        cel:string,
        email:string
    ){
        const user=users.value.find(
            user=>user.id===id)
        if(user){
            user.name=name
            user.age=age
            user.city=city
            user.cel=cel
            user.email=email
        }
    }
    return {
        users,
        getUsersByCity,
        addUser,
        deleteUser,
        editUser
    }
})