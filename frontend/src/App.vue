<script setup>
import { ref } from "vue";
import { login, getTareas } from "./services/api.js";

const tareas = ref([]);

const hacerLogin = async () => {
  await login("test@test.com", "1234");
  alert("Login correcto");
};

const cargarTareas = async () => {
  tareas.value = await getTareas();
};
</script>

<template>
  <div class="container">
    <h1>Tareas</h1>

    <button @click="hacerLogin">Login</button>
    <button @click="cargarTareas">Ver tareas</button>

      <ul>
        <li v-for="t in tareas" :key="t.id">
          {{ t.nombre || t.titulo || t.descripcion }}
        </li>
      <!--<li v-for="t in tareas" :key="t.id">
        {{ t.titulo }}
      </li>-->
    </ul>
  </div>
</template>