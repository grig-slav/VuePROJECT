<template>
     <div class="card">
        <header>
            <slot name="title"></slot>
        </header>
        <main>
            <slot></slot>
        </main>
        <footer>
            <slot name="actions"></slot>
        </footer>
    </div>
</template>
<style scoped>
.card{
    width: 350px;
    padding: 20px;
    margin: 10px;
    border: 1px solid gray;
    border-radius: 10px;
}
</style>
