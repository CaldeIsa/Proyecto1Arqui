<template>
  <div class="card">
    <img v-if="img" :src="img" :alt="title || ''" loading="lazy" />
    <div class="pad">
      <component :is="isLink ? 'NuxtLink' : 'div'" :to="isLink ? to : undefined" class="title">
        {{ title }}
      </component>
      <p class="muted"><slot name="subtitle"></slot></p>
      <div class="chips"><slot name="chips"></slot></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  img?: string
  to?: string
}>()

const { to, img, title } = props
const isLink = computed(() => Boolean(to))
</script>
