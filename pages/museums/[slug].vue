<script setup lang="ts">
const route = useRoute()
const museum = await queryContent('museums', route.params.slug as string).findOne()
const paintings = await queryContent('paintings').where({ museumSlug: museum.slug }).find()
</script>

<template>
  <div class="container">
    <div class="two-col">
      <div>
        <img :src="museum.image" :alt="museum.name" class="detail-img" />
        <div class="section">
          <h1>{{ museum.name }}</h1>
          <p class="muted">{{ museum.city }}, {{ museum.country }} • Fundado: {{ museum.founded }}</p>
          <a v-if="museum.website" :href="museum.website" target="_blank">Sitio web</a>
        </div>
      </div>
      <div>
        <h3>Pinturas en este museo</h3>
        <EntityGrid>
          <UiCard v-for="p in paintings" :key="p._path" :title="p.title" :img="p.image" :to="p._path">
            <template #subtitle>{{ p.year }} • {{ p.technique }}</template>
            <template #chips>
              <NuxtLink class="chip" :to="'/artists/' + p.artistSlug">👤 {{ p.artistName || p.artistSlug }}</NuxtLink>
            </template>
          </UiCard>
        </EntityGrid>
      </div>
    </div>
  </div>
</template>
