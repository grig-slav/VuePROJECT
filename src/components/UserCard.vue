<script setup lang="ts">
import{ref} from 'vue'
const props=defineProps<{
    id:number
    name:string
    age:number
}>()
const emit=defineEmits<{
    deleteUser:[id:number]
}>()
function removeId(){
    emit('deleteUser',props.id)
}

</script>
<template>
    <div>
        <h2>{{ name }}</h2>
        <p>
           Возраст {{ age }}
        </p>
        <button @click="removeId">Удалить</button>
    </div>

</template>
