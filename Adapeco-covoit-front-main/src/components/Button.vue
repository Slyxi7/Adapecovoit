<template>
    <div :class="'btn' + index" class="btn">{{ btnText }}</div>
</template>

<script setup>
    import { defineProps, onMounted } from 'vue';
    import gsap from 'gsap';
    import CSSPlugin from 'gsap/CSSPlugin';

    gsap.registerPlugin(CSSPlugin);

    const props = defineProps({
        btnText : String,
        anim: String,
        index: Number
        // fromX: Number,
        // toX: Number
    }) 
    const anim1 = () => {
        gsap.from(`.btn${props.index}`,{
            x: -200 , opacity: 0, duration: 1
        })
    }
    const anim2 = () => {
        gsap.from(`.btn${props.index}`,{
            y: 200 , opacity: 0, duration: 1, delay:0.2
        })
    }
    const anim3 = () => {
        gsap.from(`.btn${props.index}`,{
            x: 200 , opacity: 0, duration: 1 , delay: 0.5
        })
    }
    onMounted(() => {
        switch (props.anim) {
            case 'anim1':
                anim1();
                return
            case 'anim2':
                anim2();
                return    
            case 'anim3':
                anim3();
                return      
            default:
                break;
        }
    })
</script>

<style scoped>
    .btn {
        background: rgb(118, 163, 79);
        font-family: 'Jersey';
        padding:  10px 10px;
        width : 220px;
        text-align: center;
        border-radius: 5px;
        margin: 20px;
    }
    @media screen and (max-width: 1020px) and (min-width: 540px) {
    .btn{
        height: 50px;
        width: 250px;
        font-size: 1.5rem; 
        padding: 20px 10px;
    }
}
</style>