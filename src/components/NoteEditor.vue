<script setup>
const props=defineProps({
    note:Object
})
const emit=defineEmits([
    'update-title',
    'update-text'
])

</script>
<template>
    <div>
        <h2>Редактор</h2>
        <input
        :value="note.title"
        @input="emit('update-title',note.id,$event.target.value)"
        placeholder="Название записи">
        <br><br>
        <textarea
        :value="note.text"
        @input="emit('update-text',note.id,$event.target.value)"
        rows="10"
        cols="50"
        placeholder="Введите текст"
        ></textarea>
    </div>
</template>