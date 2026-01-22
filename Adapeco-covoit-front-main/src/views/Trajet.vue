<template>
<BtnList :btn="btn"/>
</template>
<script setup>
import BtnList from '@/components/BtnList.vue';
import { ref } from 'vue';
//osef
const btn = ref([{name:'Trouver un trajet', anim: 'anim1'},{name:'Proposer un trajet', anim: 'anim2'},{name:'Mes trajet', anim: 'anim3'}])
</script>

<style scoped>
</style>