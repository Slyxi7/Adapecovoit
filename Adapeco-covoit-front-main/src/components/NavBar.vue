<template>
<div class="main">
    <h1 @click="goToHome">Adape<span class="titleText">Covoit</span></h1>
    <IcProfileCircle 
    class="iconProfil" 
    @click="goToProfil"
    v-if="store.getters.isLogged"/>
    <img class="img" src="../assets/img/voiture.png" alt="voiture.png">
    <ul>
        <li @click="goToRegister" v-if="!store.getters.isLogged"><span >Inscription</span></li>
        <li @click="goToLogin" v-if="!store.getters.isLogged"><span>Connexion</span></li>
        <li @click="goToHome" v-if="store.getters.isLogged"><BsHouseDoorFill 
            class="icon"
            /></li>
        <li @click="goToMessage" v-if="store.getters.isLogged"><AnTwotoneMessage 
            class="icon"
            />
        </li>
        <li @click="goDeLog" v-if="store.getters.isLogged"><span>Deconnexion</span></li>
    </ul>
</div>
</template>

<script setup>

import { useRouter } from 'vue-router';
import gsap from 'gsap';
import CSSPlugin from 'gsap/CSSPlugin';
import { onMounted } from 'vue';
import { useStore } from 'vuex';
import { BsHouseDoorFill } from '@kalimahapps/vue-icons';
import { AnTwotoneMessage } from '@kalimahapps/vue-icons';
import { IcProfileCircle } from '@kalimahapps/vue-icons';


gsap.registerPlugin(CSSPlugin)


const store = useStore()
const router = useRouter()
const goToRegister = () => {
 router.push('/register')
}
const goToLogin = () => {
    router.push('/login')
}
const goDeLog = () => {
    store.dispatch('logout')
    router.push('/')
}
const goToHome = () => {
    router.push('/')
}
const goToMessage = () => {
  router.push('/message')
}
const goToProfil = () => {
    router.push('/profile')
}
onMounted(() => {
    gsap.from('.img', {
        x: -1000 , duration: 1.5
    })
})
</script>

<style scoped>

.main{
    position: relative;
    width: 100vw;
    height: auto;
    min-height: 20vh;
    background: rgb(217, 217, 217);
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: space-around;
    background-image: url(../assets/img/route.jpg);
    background-repeat: repeat-x;
    background-position-y: 60%;
    background-position-x: 30%;
    background-size: 70%;
    min-height: max-content;

    
}  
.iconProfil{
    position: absolute;
    font-size: 3.5rem;
    top: 10%;
    right: 10%;
}
.iconProfil:hover{
    cursor: pointer;
}
h1{
    font-family: 'Jersey';
    padding: 20px;
    margin-bottom: 100px;
}
.titleText{
    color: rgb(118, 163, 79);
}
.img{
    position: absolute;
    width: 80px;
    height: 80px;
    
}
ul{
    
    width: 100%;
    height: max-content;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding-bottom: 5px;
    padding-top: 5px; 
}
li{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px 20px;
    border-radius: 5px;
    background: rgb(118, 163, 79); 
    font-size: 1rem;
}
/* .icon{
 font-size: 2rem;
} */
li:hover{
    cursor: pointer;
    background: rgb(120 ,150 ,80);
}
span{
    color: rgb(54, 54, 54);
    text-transform: uppercase;
    font-family: 'Jersey';
}
h1:hover{
 cursor: pointer;
}
@media screen and (max-width: 1030px ) and (min-width: 500px) {
 .main{
    background-size: 50%;
    background-position-y: 65%;
 }
 ul{
    height: max-content;
 }
 .img{
   width: 100px;
   height: 100px;
 }
 li{
    font-size: 1.5rem;
 }
 h1{
    font-size: 4rem;
 }
} 
@media screen  and (min-width: 1030px) {
 .main{
    background-size: 30%;
    background-position-y: 60%;
 }
 .iconProfil{
    top: 5%;
 }
 .img{
    width: 100px;
    height: 100px;
    top: 30%;
 }
 li{
    border-radius: 5px;
    font-size: 1.5rem;
    
 }
 h1{
    font-size: 3rem;
 }
} 

</style>