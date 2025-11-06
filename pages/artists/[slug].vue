<script setup lang="ts">
const route = useRoute()
const artist = await queryContent('artists', route.params.slug as string).findOne()
const paintings = await queryContent('paintings').where({ artistSlug: artist.slug }).find()
</script>

<template>
  <div class="container">
    <div class="two-col">
      <div>
        <img :src="artist.image" :alt="artist.name" class="detail-img" />
        <div class="section">
          <h1>{{ artist.name }}</h1>
          <p class="muted">{{ artist.nationality }} • {{ artist.born }}–{{ artist.died || '†' }}</p>
          <p v-if="artist.summary" style="margin-top:10px">{{ artist.summary }}</p>
          <a v-if="artist.website" :href="artist.website" target="_blank">Sitio oficial / referencia</a>
        </div>
      </div>
      <div>
        <h3>Pinturas de {{ artist.name }}</h3>
        <EntityGrid>
          <UiCard v-for="p in paintings" :key="p._path" :title="p.title" :img="p.image" :to="p._path">
            <template #subtitle>{{ p.year }} • {{ p.technique }}</template>
            <template #chips>
              <NuxtLink class="chip" :to="'/museums/' + p.museumSlug">🏛️ {{ p.museumName || p.museumSlug }}</NuxtLink>
            </template>
          </UiCard>
        </EntityGrid>
      </div>
    </div>
  </div>
</template>
