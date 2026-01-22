<template>
  <div class="home">
    <div class="pres" v-if="!showBtn">
      <p>Le covoiturage permet de reduire la consommation d’énergie et les émissions de CO2.</p>
      
    </div>
    <div class="Btn">
      <ul>
        <li @click="goToTrajectView"><PhDuotoneRoadHorizon  class="icon"/>Trajet</li>
        <li @click="goToGroupeView"><MdTwoToneGroups class="icon"/>Groupes</li>
        
      </ul>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';
import { PhDuotoneRoadHorizon } from '@kalimahapps/vue-icons';
import { MdTwoToneGroups } from '@kalimahapps/vue-icons';
import { useRouter } from 'vue-router';
import { gsap } from 'gsap/gsap-core';
import CSSPlugin from 'gsap/CSSPlugin';

gsap.registerPlugin(CSSPlugin)

const store = useStore()
const router = useRouter()
const showBtn = computed(()=> store.getters.isLogged)
const goToTrajectView = () => {
 router.push('/trajet')
}
const goToGroupeView = () => {
 router.push('/groupe')
}


</script>

<style scoped>
.home{
  width: 100vw;
  height: 80vh;
}
.pres{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  width: 100%;
  height: 100%;
  
}
.pres p{
  grid-row: 1;
  grid-column: 1/2;
  width: 30vw;
  text-align: center;
  font-family: 'Jersey';
  font-size: 1.4rem;
  text-wrap:balance;
  margin-top:40px;
  margin-left: 20px;
}

@media screen and (max-width: 400px ){
  .pres p {
    font-size: 1rem;
  }
}
ul{
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-top: 100px;
}
li{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: max-content;
    height: 80px;
    padding: 5px;
    border-radius: 5px;
    background: rgb(118, 163, 79);
    font-family: 'Jersey';
    
}
li:hover{
    cursor: pointer;
    background: rgb(120 ,150 ,80);
}
.icon{
  width: 100px;
  height: 100px;
}

</style>
