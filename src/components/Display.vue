<template>
  <hr />
  <h1>Crud using VueJs</h1>
   <div style="float: right;">
      <form @submit.prevent="changeLanguage">
        <label for="language">Language: </label>
          <select id="language" v-model="selectedLanguage" @change="changeLanguage" style="background-color: black; color: white;">
            <option value="en">English</option>
            <option value="ar">Arabic</option>
          </select>
      </form>
  </div>
  <br>
  <router-link to="/">
      <button style="color: white; background-color: black; align-content: space-between; ">Log Out</button>
    </router-link>
  <hr />
  <div>
  </div>
  <div style="text-align: right; padding: 10px;">
    <h2 style="text-align: left; color: white;">Product Details</h2>
    <router-link to="/create">
      <button style="color: white; background-color: grey;">+Create New Product</button>
    </router-link>
  </div>
  <br />
  <p v-if="successMessage" style="color: green; text-align: center;">{{ successMessage }}</p>

  <div>
    <table>
      <thead>
        <tr>
          <th>Product ID</th>
          <th>Product Name</th>
          <th>SKU</th>
          <th>Price</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.sku }}</td>
          <td>{{ item.price }}</td>
          <td>
            <router-link :to="{ name: 'Edit', params: { id: item.id } }">
              <button style="background-color: lightskyblue;">Edit</button>
            </router-link>
          </td>
          <td>
            <button style="background-color: red;" @click="deleteItem(item.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

export default {
  setup() {
    const items = ref([])
    const successMessage = ref('')
    const route = useRoute()

    
    const fetchItems = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('http://demo.test/api/vues', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    items.value = response.data;
  } catch (error) {
    console.error('Failed to fetch items:', error);
  }
}

    const deleteItem = async (id) => {
  if (!confirm('Are you sure you want to delete this item?')) return;

  try {
    const token = localStorage.getItem('token');
    await axios.delete(`http://demo.test/api/vues/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    await fetchItems();
  } catch (error) {
    console.error('Failed to delete item:', error);
  }
}
    onMounted(() => {
      fetchItems()

      if (route.query.success) {
        successMessage.value = route.query.success
        setTimeout(() => (successMessage.value = ''), 3000)
      }
    })

    return {
      items,
      fetchItems,
      deleteItem,
      successMessage
    }
  }
}
</script>

<style>
body {
  background-color: rgb(44, 46, 53);
}

h1 {
  background-color: black;
  color: grey;
  text-align: center;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  padding: 8px;
  text-align: left;
  border-bottom: 1px solid #ddd;
  color: white;
}

tr:hover {
  background-color: black;
}

button {
  cursor: pointer;
}
</style>
