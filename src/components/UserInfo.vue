<script setup>
defineProps({
    name:String,
    age:Number,
    active:Boolean
})
</script>
<template>
    <div class="card">
        <h2>{{ name }}</h2>
        <p>
            Возраст: {{ age }}
        </p>
        
     
    </div>
</template>