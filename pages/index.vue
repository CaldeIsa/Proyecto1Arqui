<script setup lang="ts">
const paintings = await queryContent('paintings').find()
const artists = await queryContent('artists').find()
const museums = await queryContent('museums').find()
</script>

<template>
  <div class="container">
    <section class="hero">
      <h1>Catálogo de Pinturas Famosas</h1>
      <p class="muted">Explora obras icónicas, sus artistas y los museos donde se exhiben. Usa los listados o navega por relaciones entre entidades.</p>
      <div class="kpi">
        <div class="box">Pinturas: <b>{{ paintings.length }}</b></div>
        <div class="box">Artistas: <b>{{ artists.length }}</b></div>
        <div class="box">Museos: <b>{{ museums.length }}</b></div>
      </div>
    </section>

    <section class="section">
      <h2>Destacadas</h2>
      <EntityGrid>
        <UiCard v-for="p in paintings.slice(0,6)" :key="p._path" :title="p.title" :img="p.image" :to="p._path">
          <template #subtitle>{{ p.year }} • {{ p.dimensions }}</template>
          <template #chips>
            <NuxtLink class="chip" :to="'/artists/' + p.artistSlug">👤 {{ p.artistName || p.artistSlug }}</NuxtLink>
            <NuxtLink class="chip" :to="'/museums/' + p.museumSlug">🏛️ {{ p.museumName || p.museumSlug }}</NuxtLink>
          </template>
        </UiCard>
      </EntityGrid>
    </section>
  </div>
</template>
