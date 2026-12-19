<script setup lang="ts">
import {useRoute} from 'vue-router'
const route=useRoute()
console.log(route.query.category);

</script>
<template>
    <h1>Товары</h1>
    <p>
        Категория: {{ route.query.category }}
    </p>
</template>