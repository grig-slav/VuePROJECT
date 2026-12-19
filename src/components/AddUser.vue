<script setup>
import{ref} from 'vue'
const name=ref('')
const age=ref(0)
const emit=defineEmits([
    'add-user'
])
function addUser() {
    emit(
        'add-user',
        name.value,
        age.value
    )
    name.value=''
    age.value=0
    
}

</script>
<template>
    <div>
            <input type="text"
            v-model="name"
            placeholder="Name">

            <input type="number"
            v-model.number="age"
            placeholder="Age">
            
            <button @click="addUser">Добавить</button>
            
    </div>
</template>
