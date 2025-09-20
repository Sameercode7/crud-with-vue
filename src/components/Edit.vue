<template>
    <div>
        <div>
            <h1 style="color: white; text-align: center;">Edit and Update</h1>
        </div>
        <div>
            <div v-if="successMessage" class="alert alert-success">
                    {{ successMessage }}
                </div>
        <form @submit.prevent="updateItem">
      <label for="name"><h2>Name:</h2></label>
      <input type="text" id="name" v-model="item.name" placeholder="John Doe" required><br>

      <label for="sku"><h2>SKU:</h2></label>
      <input type="text" id="sku" v-model="item.sku" placeholder="Should be Unique" required>


      <label for="price"><h2>Price:</h2></label>
      <input type="text" id="price" v-model="item.price" placeholder="999" required><br><br>

      <div>
        <button type="submit">Update</button>
      </div>
    </form> 
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import { onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export default {
    setup(){
        const item = reactive({ name: '', sku: '', price: '' });
        const route = useRoute();
        const router = useRouter();
        const successMessage = ref('');

        const getItem = async () => {
  const token = localStorage.getItem('token');
  const uri = `http://demo.test/api/vues/${route.params.id}/edit`;

  try {
    const response = await axios.get(uri, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    Object.assign(item, response.data);
  } catch (error) {
    console.error("Failed to fetch item:", error);
    alert("Failed to fetch item: " + (error.response?.data?.message || 'Unknown error'));
  }
};

const updateItem = async () => {
  const token = localStorage.getItem('token');
  const uri = `http://demo.test/api/vues/${route.params.id}`;

  try {
    await axios.patch(uri, item, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    successMessage.value = 'Item Updated Successfully!';
    setTimeout(() => {
      successMessage.value = '';
      router.push({ name: 'Display' });
    }, 1000);
  } catch (error) {
    console.error('Update failed:', error);
    alert('Update failed: ' + (error.response?.data?.message || 'Unknown error'));
  }
};


        onMounted(getItem);

        return {
            item,
            updateItem,
            successMessage
        };
    }
}
</script>

<style scoped>
h1{
    text-align: center;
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