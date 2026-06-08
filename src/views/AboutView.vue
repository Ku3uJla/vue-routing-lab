<script>
export default {
  name: 'AboutView',
  // Данные компонента
  data() {
    return {
      description: 'Политех лучше всех!'
    }
  },
  // Хук жизненного цикла
  mounted() {
    console.log('AboutView (Options API) успешно смонтирован!')
  }
}
</script>

<template>
  <div class="page">
    <h1>О нас</h1>
    
    <p class="polytech-text">
      {{ description }}
    </p>

  </div>
</template>

<style scoped>
.polytech-text {
  margin-top: 15px;
  font-size: 20px;
  font-weight: bold;
  color: #42b883; /* Покрасим в фирменный зеленый цвет Vue */
  border-left: 4px solid #35495e;
  padding-left: 10px;
}
.sub-text {
  margin-top: 30px;
  font-size: 14px;
  color: #777;
  font-style: italic;
}
</style>