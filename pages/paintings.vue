<script setup lang="ts">
const paintings = await queryContent('paintings').sort({ year: 1 }).find()
</script>

<template>
  <div class="container">
    <h1>Pinturas</h1>
    <EntityGrid>
      <UiCard v-for="p in paintings" :key="p._path" :title="p.title" :img="p.image" :to="p._path">
        <template #subtitle>{{ p.year }} • {{ p.technique }}</template>
        <template #chips>
          <NuxtLink class="chip" :to="'/artists/' + p.artistSlug">👤 {{ p.artistName || p.artistSlug }}</NuxtLink>
          <NuxtLink class="chip" :to="'/museums/' + p.museumSlug">🏛️ {{ p.museumName || p.museumSlug }}</NuxtLink>
        </template>
      </UiCard>
    </EntityGrid>
  </div>
</template>
