<template>
  <div class="long-container">
    <h2>Inscription</h2>
    <form class="form-container" @submit.prevent="handleRegister">
      <div class="input-container">
        <label for="last-name">Nom : </label>
        <input v-model="lastname" type="text" required />
      </div>
      <div class="input-container">
        <label for="first-name">Prénom : </label>
        <input v-model="firstname" type="text" required />
      </div>
      <div class="input-container">
        <label for="email">Email : </label>
        <input v-model="email" type="text" required />
      </div>
      <div class="input-container password-container">
        <label for="password">Mot de passe : </label>
        <div class="inputEyes">
            <input
              v-model="password"
              :type="mdpvisible ? 'texte' : 'password'"
              id="password"
              required
            />
            <img @click="cliquemdp" class="oeil_mdp" src="../assets/img/oeil.png" />
        </div>
      </div>
      <div class="input-container password-container">
        <label for="password">Confirmer mot de passe : </label>
        <div class="inputEyes">
            <input
              v-model="confpassword"
              :type="confmdpvisible ? 'texte' : 'password'"
              id="conf-password"
              required
            />
            <img @click="cliqueconfmdp" class="oeil_mdp" src="../assets/img/oeil.png" />
        </div>
      </div>
      <div>
        <label>Choisi ta classe (formation actuel) :</label>
        <select v-model="classe">
          <option disabled value="">Choisissez</option>
          <option>CDUI</option>
          <option>CDA</option>
        </select>
      </div>
      <button id="bouton_submit" type="submit">S'inscrire</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

const mdpvisible = ref(false);
const confmdpvisible = ref(false);
const apiUrl = process.env.VUE_APP_API_URL;
const lastname = ref(""),
  firstname = ref(""),
  password = ref(""),
  email = ref(""),
  confpassword = ref(""),
  classe = ref("");
const apiError = ref(false);
const errorMsg = ref("");
const router = useRouter()
const store = useStore()
const cliquemdp = () => {
  mdpvisible.value = !mdpvisible.value;
  return;
};

const cliqueconfmdp = () => {
  confmdpvisible.value = !confmdpvisible.value;
  return;
};

const handleRegister = async () => {
    if (confpassword.value != password.value) {
        errorMsg.value = "Les mots de passe sont différents";
        apiError.value = true;
        password.value = "";
        confpassword.value = "";
    } 
        try {
    if (!lastname.value || !firstname.value || !email.value || !password.value || !classe.value){
        return alert("Veuillez remplir tous les champ");
        
    }
      const response = await fetch(`${apiUrl}/api/users/register`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          lastname: lastname.value,
          firstname: firstname.value,
          email: email.value,
          password: password.value,
          classe: classe.value,
        }),
      });

      console.log(response);
      if (response.ok) {
          const data = await response.json();
        await store.dispatch("login", data.token);
        router.push("/");
        //changer de page
      } else {
        const data = await response.json();
        apiError.value = true;
        errorMsg.value = data.message;
        lastname.value = "";
        firstname.value = "";
        email.value = "";
        password.value = "";
        confpassword.value = "";
        classe.value = "";
      }
    } catch (err) {
      console.log(err);
    }
  
};
</script>

<style scoped>
.long-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: max-content;
  max-width: 100vw;
  padding: 50px;
  background: rgb(230, 225, 225);
  margin-top: 50px;
  border-radius: 5px;
  font-family: 'Jersey';
  
}

.form-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 400px;
}

#bouton_submit {
  margin-top: 10px;
  align-self: center;
  padding: 12px 24px;
  font-size: 1.2rem;
  width: 100%;
  max-width: 300px;
  border: none;
  background-color: rgb(118, 163, 79);
  color: rgb(0, 0, 0);
  border-radius: 5px;
  cursor: pointer;
}

#bouton_submit:hover {
  background-color: rgb(120, 150, 80);
}

.form-container input {
  padding: 12px;
  font-size: 1.2rem;
  width: 90%;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
  margin: 5px;
}

.form-container label {
  font-size: 1.1rem;
  margin-bottom: 5px;
}


h2 {
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.input-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}
.inputEyes{
    display: flex;
    align-items: center;
    width: 100%;
    justify-content: space-around;
}
.password-container input {
  padding-right: 70px;
  flex: 1;
}
.password-container {
  display: flex;
  width: 100%;
  padding-right: 50px;
}
.oeil_mdp {
  width: 20px;
  height: 20px;
  cursor: pointer;
}
</style>