<script setup lang="ts">
const museums = await queryContent('museums').sort({ name: 1 }).find()
</script>

<template>
  <div class="container">
    <h1>Museos</h1>
    <EntityGrid>
      <UiCard v-for="m in museums" :key="m._path" :title="m.name" :img="m.image" :to="'/museums/' + m.slug">
        <template #subtitle>{{ m.city }}, {{ m.country }}</template>
        <template #chips>
          <span class="chip">Fundado: {{ m.founded }}</span>
        </template>
      </UiCard>
    </EntityGrid>
  </div>
</template>
