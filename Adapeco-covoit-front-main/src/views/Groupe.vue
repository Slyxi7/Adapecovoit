<template>
<BtnList :btn="btn"/>
</template>

<script setup>
import BtnList from '@/components/BtnList.vue';
import { ref } from 'vue';

const btn = ref([{name:'Trouver un groupe', anim: 'anim1'},{name:'Créer un groupe', anim: 'anim2'},{name:'Mes Groupes', anim: 'anim3'}])
</script>

<style setup>

</style>