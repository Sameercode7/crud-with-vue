<template>
  <div class="card">
    <div>
      <h2>Login</h2>
    </div>
    <div>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />
        </div>
        <div class="form-group">
          <label for="password">Password:</label>
          <input type="password" id="password" v-model="password" required />
        </div>
        <button type="submit">Log In</button>
        <p v-if="errorMessage" style="color: red;">{{ errorMessage }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const router = useRouter()

const handleLogin = async () => {
  errorMessage.value = '';
  try {
    const response = await fetch("http://demo.test/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    });

    const result = await response.json();

    if (result.success && result.access_token) {

      localStorage.setItem('token', result.access_token);

      router.push('/display');
    } else {
      errorMessage.value = result.message || 'Login failed';
    }
  } catch (error) {
    console.error('Login Error:', error);
    errorMessage.value = 'Server error. Please try again.';
  }
};

</script>

<style scoped>
.card {
  border: 1px solid white;
  border-radius: 5%;
  margin-top: 5%;
  padding: 5%;
  color: white;
  width: 300px;
  background-color: #333;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.form-group input {
  width: 100%;
  padding: 8px;
  border: none;
  border-radius: 4px;
  box-sizing: border-box;
}

/* .card {
  border: 1px solid white;
  border-radius: 5%;
  margin-top: 5%;
  padding: 5%;
  color: white;
  width: 300px;
  background-color: #333;
} */
</style>
