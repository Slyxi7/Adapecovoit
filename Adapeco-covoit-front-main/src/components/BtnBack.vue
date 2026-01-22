<template>
<div class="main" @click="$emit('back')">
    <img src="../assets/icons/fleche-petite-gauche.svg" alt="fleche-petite-gauche.svg">
</div>
</template>

<script setup>
</script>

<style scoped>
img{
    width: 50px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 50px;
    padding: 5px;
    border-radius: 5px;
    background: rgb(118, 163, 79);
}

</style>