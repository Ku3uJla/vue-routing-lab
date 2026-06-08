<script setup>
import { ref, onMounted } from 'vue'

// Объявляем реактивное состояние
const counter = ref(0)

const increment = () => {
  counter.value++
}

// Хук жизненного цикла
onMounted(() => {
  console.log('HomeView (Composition API) успешно смонтирован!')
})
</script>

<template>
  <div class="page">
    <h1>Главная страница</h1>

    <div class="demo-box">
      <p>Счетчик кликов: <strong>{{ counter }}</strong></p>
      <button @click="increment" class="btn">Увеличить</button>
    </div>
  </div>
</template>

<style scoped>
.demo-box {
  background: #fff;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-top: 15px;
}
.btn {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}
</style>