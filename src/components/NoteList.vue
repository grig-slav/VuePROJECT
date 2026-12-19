<script setup>
defineProps({
    notes:Array
})
const emit=defineEmits([
    'select-note',
    'delete-note'
])
</script>
<template>
<div>
    <h2>Записи</h2>
    <div v-for="value in notes":key=value.id>
        <button @click="emit('select-note',value.id)" >
            {{ value.title }}
        </button>
        <button @click="emit('delete-note',value.id)">
            удалить
        </button>

    </div>
</div>
</template>