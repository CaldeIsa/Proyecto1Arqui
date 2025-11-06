<template>
  <div>
    <header class="nav">
      <div class="wrap">
        <NuxtLink class="logo" to="/">🎨 Catálogo de Pinturas</NuxtLink>
        <nav>
          <NuxtLink to="/paintings">Pinturas</NuxtLink>
          <NuxtLink to="/artists">Artistas</NuxtLink>
          <NuxtLink to="/museums">Museos</NuxtLink>
        </nav>
      </div>
    </header>
    <NuxtPage />
    <footer>Proyecto académico • Nuxt + @nuxt/content</footer>
  </div>
</template>
