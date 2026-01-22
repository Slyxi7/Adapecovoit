<template>
  <div class="mainApp">
    <NavBar/>
    <BtnBack class="arrow" @back="back" v-if="route.fullPath != '/'"/>
    <router-view />

  </div>
</template>
<script setup>
import { useRoute , useRouter} from 'vue-router';
import NavBar from './components/NavBar.vue';
import BtnBack from './components/BtnBack.vue';

const router = useRouter()
const route = useRoute()

const back = () => {
  router.back()
}
</script>
<style>
*{
  margin: 0;
  padding: 0;
  overflow: hidden;
  box-sizing: border-box;
}

@font-face {
    font-family: 'Jersey';
    src: url(assets/Font/Jersey_25/Jersey25-Regular.ttf);
}
.mainApp{
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  max-width: 100vw;
  background-image: url("./assets/img/city-driver-concept-illustration_114360-1209.png" );
  background-repeat: no-repeat;
  background-size: 90%;
  background-position-x: 290%;
  background-position-y: 90%;

}
#imgHome{
  position: absolute;
  z-index: -2;
  top: 80%;
  left: 70%;
  transform: translate(-50%,-50%);
  width: 350px;
  height: auto;
}
.arrow{
  position: absolute;
  top: 25%;
  left: 5%;
}
@media screen and (max-width: 1025px ) and (min-width: 300px) {
  .mainApp{
    background-size: 60%;
    background-position-y: 80%;
    background-position-x: 105%;
  }
  .arrow{
    top: 35%;
  }
}
@media screen and (min-width: 1040px) {
  .mainApp{
    background-size: 50%;
    background-position-y: 95%;
    background-position-x: 100%;
  }
  .arrow{
    top: 35%;
  }
}
</style>
