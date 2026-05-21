import { createApp } from 'vue'
import App from './App.vue'
import axios from 'axios' 

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'https://localhost:3000/api';

const app = createApp(App);
app.mount('#app');