<script setup lang="ts">
const artists = await queryContent('artists').sort({ name: 1 }).find()
</script>

<template>
  <div class="container">
    <h1>Artistas</h1>
    <EntityGrid>
      <UiCard v-for="a in artists" :key="a._path" :title="a.name" :img="a.image" :to="'/artists/' + a.slug">
        <template #subtitle>{{ a.nationality }} • {{ a.born }}–{{ a.died || '†' }}</template>
      </UiCard>
    </EntityGrid>
  </div>
</template>
