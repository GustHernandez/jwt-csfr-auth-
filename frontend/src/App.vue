<script setup>
import { ref, onMounted } from "vue";
import { loginConGoogle, loginLocal, getTareas, crearTarea, eliminarTarea } from './services/api.js';

// Estados de la sesión y la app
const logueado = ref(false);
const cargando = ref(true);
const tareas = ref([]);

// Formulario de Login Local
const emailLocal = ref("");
const passLocal = ref("");

// Formulario de Tareas
const nuevoTitulo = ref("");
const nuevaDesc = ref("");

// Verificar si ya hay una sesión activa al abrir la página
const verificarSesion = async () => {
  try {
    cargando.value = true;
    tareas.value = await getTareas();
    logueado.value = true; // Si obtuvo las tareas, omitimos el login
  } catch (error) {
    logueado.value = false; // No hay cookie válida, se queda en login
  } finally {
    cargando.value = false;
  }
};

// Ejecutar Login Local (Usuario/Contraseña)
const manejarLoginLocal = async () => {
  if (!emailLocal.value.trim() || !passLocal.value.trim()) return;
  try {
    await loginLocal(emailLocal.value, passLocal.value);
    await verificarSesion(); // Refrescamos para saltar al dashboard
  } catch (error) {
    alert("Credenciales incorrectas. Intenta de nuevo.");
  }
};

// CRUD Acciones
const agregarTarea = async () => {
  if (!nuevoTitulo.value.trim()) return;
  try {
    await crearTarea({ titulo: nuevoTitulo.value, descripcion: nuevaDesc.value });
    nuevoTitulo.value = "";
    nuevaDesc.value = "";
    tareas.value = await getTareas(); // Recarga automática limpia
  } catch (e) {
    alert("Error al añadir la tarea");
  }
};

const borrarTarea = async (id) => {
  try {
    await eliminarTarea(id);
    tareas.value = await getTareas();
  } catch (e) {
    alert("Error al eliminar");
  }
};

onMounted(verificarSesion);
</script>

<template>
  <div id="app" class="dashboard-theme">
    
    <div v-if="cargando" class="main-card text-center">
      <code>Verificando entorno seguro TLS...</code>
    </div>

    <div v-else-if="!logueado" class="main-card auth-card">
      <header class="text-center">
        <h1>Iniciar <span class="purple-text">Sesión</span></h1>
      </header>

      <form @submit.prevent="manejarLoginLocal" class="local-form">
        <div class="form-group">
          <label>Correo </label>
          <input v-model="emailLocal" type="email" placeholder="ejemplo@uabc.edu.mx" class="custom-input" required />
        </div>
        <div class="form-group">
          <label>Contraseña</label>
          <input v-model="passLocal" type="password" placeholder="••••••••" class="custom-input" required />
        </div>
        <button type="submit" class="btn-submit">Ingresar al Sistema</button>
      </form>

      <div class="divider"><span>ó</span></div>

      <button @click="loginConGoogle" class="btn-google">
        <img src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" alt="Google" />
        Continuar con Google
      </button>
    </div>

    <div v-else class="main-card dashboard-card">
      <header>
        <h1>Mis <span class="purple-text">Tareas</span></h1>
        <p class="subtitle">Panel de Gestión Protegido por JWT</p>
      </header>

      <div class="task-form">
        <h3>Crear Nueva Tarea</h3>
        <div class="form-group-row">
          <input v-model="nuevoTitulo" placeholder="¿Qué hay que hacer?" class="custom-input" />
          <input v-model="nuevaDesc" placeholder="Descripción corta (opcional)" class="custom-input" />
          <button @click="agregarTarea" class="btn-add">Añadir</button>
        </div>
      </div>

      <div class="tasks-container">
        <h3>Pendientes actuales ({{ tareas.length }})</h3>
        <ul class="task-list">
          <li v-for="t in tareas" :key="t.id" class="task-item">
            <div class="task-info">
              <span class="task-title">{{ t.nombre || t.titulo }}</span>
              <span class="task-desc">{{ t.descripcion || 'Sin descripción' }}</span>
            </div>
            <button @click="borrarTarea(t.id)" class="btn-delete">❌</button>
          </li>
        </ul>
      </div>

      <footer id="spacer">
        <code>Rol: Usuario Autenticado | Base de Datos Conectada</code>
      </footer>
    </div>

  </div>
</template>

<style scoped>
/* Estilos globales y maquetación Dark */
.dashboard-theme {
  background-color: #16171d !important;
  color: #f3f4f6 !important;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
}

.main-card {
  background: #1f2028;
  border: 1px solid #2e303a;
  border-radius: 16px;
  padding: 40px;
  max-width: 500px;
  width: 100%;
  box-shadow: rgba(0, 0, 0, 0.4) 0px 10px 30px;
}

.text-center { text-align: center; }
.purple-text { color: #c084fc; font-weight: 700; }
.subtitle { color: #9ca3af; font-size: 13px; margin-top: -10px; margin-bottom: 25px; }

/* Estilos del Formulario de Login */
.local-form { display: flex; flex-direction: column; gap: 15px; text-align: left; }
.form-group { display: flex; flex-direction: column; gap: 5px; }
.form-group label { font-size: 13px; color: #9ca3af; }

.custom-input {
  background: #16171d;
  border: 1px solid #2e303a;
  color: #f3f4f6;
  padding: 12px 14px;
  border-radius: 8px;
  font-size: 14px;
}
.custom-input:focus { outline: 1px solid #c084fc; }

.btn-submit {
  background: #c084fc;
  color: #16171d;
  border: none;
  padding: 12px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 10px;
}

/* Divisor estético */
.divider {
  text-align: center;
  margin: 20px 0;
  position: relative;
}
.divider::before {
  content: "";
  position: absolute;
  top: 50%; left: 0; right: 0;
  height: 1px; background: #2e303a;
  z-index: 1;
}
.divider span {
  background: #1f2028;
  padding: 0 10px;
  color: #6b6375;
  position: relative; z-index: 2;
  font-size: 14px;
}

.btn-google {
  width: 100%;
  background: #fff;
  color: #1f2028;
  border: none;
  padding: 12px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

/* Dashboard CRUD Layout */
.form-group-row { display: flex; flex-direction: column; gap: 10px; }
.task-form { background: #16171d; padding: 20px; border-radius: 12px; border: 1px solid #2e303a; margin-bottom: 25px; text-align: left; }
.task-form h3 { margin-top: 0; font-size: 15px; }
.btn-add { background: #c084fc; color: #16171d; border: none; padding: 10px; font-weight: 600; border-radius: 6px; cursor: pointer; }

.tasks-container { text-align: left; }
.task-list { padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; }
.task-item { background: #2f303a; border: 1px solid #3f4150; padding: 12px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; }
.task-info { display: flex; flex-direction: column; }
.task-title { font-weight: 600; }
.task-desc { font-size: 12px; color: #9ca3af; }
.btn-delete { background: transparent; border: none; cursor: pointer; }

#spacer { margin-top: 25px; border-top: 1px solid #2e303a; padding-top: 15px; font-size: 11px; color: #6b6375; text-align: center; }
</style>