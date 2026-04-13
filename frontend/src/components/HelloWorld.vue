<script setup>
import { login, getTareas } from "../services/api.js";

const hacerLogin = async () => {
  const res = await login("test@test.com", "1234");
  console.log("Login:", res);
};

const cargarTareas = async () => {
  const tareas = await getTareas();
  console.log(tareas);
};
</script>

<template>
  <button @click="hacerLogin">Login</button>
  <button @click="cargarTareas">Ver tareas</button>
</template>