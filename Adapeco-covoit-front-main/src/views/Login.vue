<template>
  <div class="long-container">
      <h2>Connexion</h2>
      <form class="form-container" @submit.prevent="handleLogin">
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
        <button id="bouton_submit" type="submit">Se connecter</button>
      </form>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { useStore } from 'vuex';
  
  
  
  const password = ref(), email = ref(), url = process.env.VUE_APP_API_URL;
  const store = useStore();
  const route = useRouter();
  const mdpvisible = ref(false);
  
  const cliquemdp = () => {
    mdpvisible.value = !mdpvisible.value;
    return;
  };
  
  const handleLogin = async () => {
      try{
          const response = await fetch(`${url}/api/users/login`,{
              method: 'POST',
              headers: {
                  'Content-type': 'application/json'
              },
              body: JSON.stringify({
                  email: email.value,
                  password: password.value
              })
          })
          console.log(response);
          
          if(response.ok){
              const data = await response.json()
              store.dispatch('login',data);
              console.log('connexion reussie');
              route.push('/')
              
          } else {
              console.log(response);
              
          }
      }catch(err){
          console.log(err);
          
      }
  }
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