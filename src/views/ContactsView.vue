<script setup>
import { ref } from 'vue'

const email = ref('')
const message = ref('')
const isSubmitted = ref(false)

const submitForm = () => {
  if (email.value && message.value) {
    isSubmitted.value = true
    // Имитация отправки данных
    console.log('Форма отправлена:', { email: email.value, message: message.value })
  }
}
</script>

<template>
  <div class="page">
    <h1>Контакты</h1>

    <form @submit.prevent="submitForm" v-if="!isSubmitted" class="feedback-form">
      <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required placeholder="your-email@example.com">
      </div>
      
      <div class="form-group">
        <label for="msg">Сообщение:</label>
        <textarea id="msg" v-model="message" required placeholder="Ваш текст..."></textarea>
      </div>

      <button type="submit" class="btn">Отправить форму</button>
    </form>

    <div v-else class="success-message">
      <h3>Спасибо!</h3>
      <p>Ваше сообщение успешно "отправлено" (выведено в консоль).</p>
    </div>
  </div>
</template>

<style scoped>
.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 400px;
  background: white;
  padding: 15px;
  border-radius: 6px;
  border: 1px solid #ddd;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
input, textarea {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.btn {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
}
.success-message {
  background: #e6f4ea;
  color: #137333;
  padding: 15px;
  border-radius: 6px;
}
</style>