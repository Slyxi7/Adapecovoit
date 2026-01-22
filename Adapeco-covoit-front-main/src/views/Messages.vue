<template>
<BtnList :btn="btn"/>
</template>

<script setup>
import BtnList from '@/components/BtnList.vue';
import { ref } from 'vue';

const btn = ref([
    {name: "Envoyer message" , anim: "anim1"},
    {name: "Mes conversation" , anim: "anim2"},

])
</script>

<style scoped>

</style>