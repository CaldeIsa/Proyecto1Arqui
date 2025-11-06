<script setup lang="ts">
const route = useRoute()
const painting = await queryContent('paintings', route.params.slug as string).findOne()
const artist = await queryContent('artists', painting.artistSlug).findOne()
const museum = await queryContent('museums', painting.museumSlug).findOne()
const related = await queryContent('paintings').where({ artistSlug: painting.artistSlug }).find()
</script>

<template>
  <div class="container">
    <div class="two-col">
      <div>
        <img :src="painting.image" :alt="painting.title" class="detail-img" />
        <div class="section">
          <ContentRenderer :value="painting" />
        </div>
      </div>
      <div>
        <h1>{{ painting.title }}</h1>
        <p class="muted">{{ painting.year }} • {{ painting.technique }} • {{ painting.dimensions }}</p>
        <div class="chips" style="margin:12px 0">
          <NuxtLink class="chip" :to="'/artists/' + artist.slug">👤 {{ artist.name }}</NuxtLink>
          <NuxtLink class="chip" :to="'/museums/' + museum.slug">🏛️ {{ museum.name }}</NuxtLink>
        </div>

        <div class="section">
          <h3>Más del mismo artista</h3>
          <EntityGrid>
            <UiCard v-for="p in related.filter(r => r.slug !== painting.slug).slice(0,6)" :key="p._path" :title="p.title" :img="p.image" :to="p._path">
              <template #subtitle>{{ p.year }} • {{ p.technique }}</template>
            </UiCard>
          </EntityGrid>
        </div>
      </div>
    </div>
  </div>
</template>
