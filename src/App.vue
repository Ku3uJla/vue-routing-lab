<template>
  <div id="layout">
    <header>
      <nav class="navigation">
        <RouterLink to="/" class="nav-link">Главная</RouterLink>
        <RouterLink to="/about" class="nav-link">О нас</RouterLink>
        <RouterLink to="/contacts" class="nav-link">Контакты</RouterLink>
        <RouterLink to="/profile" class="nav-link">Профиль</RouterLink>
      </nav>
    </header>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
#layout {
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.navigation {
  display: flex;
  gap: 15px;
  padding-bottom: 20px;
  border-bottom: 2px solid #ececec;
  margin-bottom: 20px;
}

.nav-link {
  text-decoration: none;
  color: #2c3e50;
  font-weight: bold;
  padding: 5px 10px;
  border-radius: 4px;
}

/* Автоматический класс Vue Router для активной ссылки */
.router-link-active {
  color: #fff;
  background-color: #42b883;
}

.content {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  min-height: 200px;
}
</style>