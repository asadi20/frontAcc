<script setup lang="ts">
import { onMounted } from 'vue'
import { useAccountTypeStore } from '@/stores/accountTypes'

const store = useAccountTypeStore()

onMounted(() => {
  store.fetchAll()
})
</script>

<template>
  <div>
    <h1>Account Types</h1>

    <div v-if="store.loading">Loading...</div>

    <ul v-else>
      <li v-for="item in store.items" :key="item.id">
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>
