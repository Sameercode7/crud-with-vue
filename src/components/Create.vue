<template>
  <div>

    <h1>Add New Product Details</h1>

    <form @submit.prevent="addItem">
      <label for="name"><h2>Product Name:</h2></label>
      <input type="text" id="name" v-model="item.name" placeholder="Ex. Books " required><br>

      <label for="sku"><h2>Product SKU:</h2></label>
      <input type="text" id="sku" v-model="item.sku" placeholder="Should be Unique" required>


      <label for="price"><h2>Product Price:</h2></label>
      <input type="text" id="price" v-model="item.price" placeholder="Ex. 999" required><br><br>

      <div>
        <button type="submit">Submit</button>
      </div>
    </form> 
    <p v-if="successMessage" style="color: green; margin-top: 20px; border: 5px; border-color: black;">{{ successMessage }}</p>
    <p v-if="errorMessage" style="color: red; margin-top: 20px; border: 5px;">{{ errorMessage }}</p>

  </div>
</template>

<script>
import { reactive, ref } from 'vue'; 
import { useRouter } from 'vue-router';
import axios from 'axios';

export default {
  setup() {
    const item = reactive({
      name: '',
      sku: '',
      price: ''
    });

    const successMessage = ref('');
    const errorMessage = ref('');
    const router = useRouter();

    const addItem = async () => {
  const uri = 'http://demo.test/api/vues';
  const token = localStorage.getItem('token');

  try {
    const response = await axios.post(uri, item, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    console.log('Item added:', response.data);

    successMessage.value = 'Product added successfully! Redirecting to Main Menu';

    item.name = '';
    item.sku = '';
    item.price = '';

    setTimeout(() => {
      router.push('/display');
    }, 2000);

  } catch (error) {
    if (error.response) {
      errorMessage.value = error.response.data.message || 'Something went wrong';
    } 
    else {
      errorMessage.value = 'Network error';
    }
    console.error('Error adding item:', error);
  }
};


    return {
      item,
      addItem,
      successMessage,
      errorMessage
    };
  }
};
</script>


<style scoped>
h2 {
  color: white;
}
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

input[type="text"],
input[type="password"] {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button {
  background-color: #007bff;
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
}

button:hover {
  background-color: #0056b3;
}
</style>
