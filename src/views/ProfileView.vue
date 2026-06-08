<script>
export default {
  name: 'ProfileView',
  data() {
    return {
      user: {
        firstName: 'Антон',
        lastName: 'Калинченко',
        role: 'Студент',
        group: '8И41'
      }
    }
  },
  computed: {
    // Вычисляемое свойство (собирает полное имя)
    fullName() {
      return `${this.user.firstName} ${this.user.lastName}`
    }
  }
}
</script>

<template>
  <div class="page">
    <h1>Профиль пользователя</h1>
    <div class="profile-card">
      <h2>{{ fullName }}</h2>
      <p><strong>Роль:</strong> {{ user.role }}</p>
      <p><strong>Группа:</strong> {{ user.group }}</p>
    </div>
  </div>
</template>

<style scoped>
.profile-card {
  background: white;
  border-left: 5px solid #35495e;
  padding: 20px;
  border-radius: 0 8px 8px 0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.badge {
  display: inline-block;
  background: #35495e;
  color: white;
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 12px;
  margin-top: 10px;
}
</style>