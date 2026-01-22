<template>
  <div class="long-container">
    <h2 id="titre">Mon profil</h2>
    <img
      id="logo_profil"
      src="../assets/img/profile-user.png"
      alt="Logo du profil"
    />    
    <div class="space">Nom : {{ lastname }}</div>
    <div class="space">Prénom : {{ firstname }}</div>
    <div class="space">Email : {{ email }}</div>
    <div class="container_mot_de_passe">
      <div>Mot de passe : ••••••</div>
      <button id="bouton_modifier" type="submit">Modifier mot de passe</button>
    </div>
    <div class="container_modifier_classe">
      <div>Classe : {{ classe }}</div>
      <button id="bouton_modifier" type="submit">Modifier la classe</button>
    </div>
    <div id="container_deconnection">
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";


const store = useStore();


const lastname = computed(() => store.getters.lastname);
const firstname = computed(() => store.getters.firstname);
console.log("le prenom est :", firstname.value);
console.log("le nom est :", lastname.value);

const email = computed(() => store.getters.email);
const classe = computed(() => store.getters.classe);


</script>

<style scoped>
.space {
  margin-bottom: 25px;
}
#titre {
  display: flex;
  margin-bottom: 20px;
}
.long-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

#logo_profil {
  width: 20%;
  margin-bottom: 20px;
  margin-left: 20px;
}
#logo_deco {
  width: 2%;
}

#bouton_modifier {
  display: block;
  margin-left: 5px;
}

#deconnection_text {
  color: red;
  display: inline;
  border: solid red 2px;
  padding: 5px;
  border-radius: 5px;
  margin-top: 10px;
}
#container_deconnection {
  display: flex;
  align-items: center;
  margin-top: 10px;
}
.container_mot_de_passe {
  display: flex;
  margin-bottom: 25px;
}
.container_modifier_classe {
  display: flex;
}
</style>
