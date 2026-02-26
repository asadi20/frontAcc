// src/stores/accountTypes.ts
import { defineStore } from 'pinia'
import { getAccountTypes } from '@/services/accountTypeService'

export const useAccountTypeStore = defineStore('accountTypes', {
  state: () => ({
    items: [] as any[],
    loading: false,
  }),

  actions: {
    async fetchAll() {
      this.loading = true
      const res = await getAccountTypes()
      this.items = res.data.data ?? res.data
      this.loading = false
    },
  },
})
