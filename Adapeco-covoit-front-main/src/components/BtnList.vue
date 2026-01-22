<template>
<div class="main">
    <!-- <ul>
        <li v-for="name , index in btn" :key="index" :class="`btn${index+1}`">{{name}}</li>
        
    </ul> -->
    <div class="btnCtn">
        <Button 
            v-for="button, index in btn" 
            :key="index" 
            :btn-text="button.name"
            :anim="button.anim"
            :index="index"
            class="btn"
        />
    </div>
</div>
</template>

<script setup>
import gsap from 'gsap';
import CSSPlugin from 'gsap/CSSPlugin';
import { onMounted } from 'vue';
import Button from './Button.vue';
gsap.registerPlugin(CSSPlugin);

const props = defineProps(
    {
        btn: Array
    }
)
onMounted(()=> {
    // gsap.from('.btn1', {
    //     x: -500 , opacity: 0 , duration: 1
    // })
    // gsap.from('.btn2', {
    //     y: 500 , opacity: 0 , duration: 1 , delay : 0.5
    // })
    // gsap.from('.btn3', {
    //     x: 500 , opacity: 0 , duration: 1 , delay : 1
    // })
})
</script>

<style scoped>
.main {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    margin-top: 100px;
}
.btnCtn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: column;
    height: max-content;
    overflow: visible;
}

.btn:hover{
    cursor: pointer;
    background: rgb(120 ,150 ,80);
    
}


</style>