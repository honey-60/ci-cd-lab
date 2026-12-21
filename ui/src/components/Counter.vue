<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(
    defineProps<{
      initialValue?: number
      label?: string
    }>(),
    {
      initialValue: 0,
      label: 'Compteur',
    }
)

const emit = defineEmits<{
  change: [value: number]
}>()

const count = ref(props.initialValue)

function increment() {
  count.value += 1
  emit('change', count.value)
}
</script>

<template>
  <div class="counter">
    <span>{{ label }} : <strong data-testid="count">{{ count }}</strong></span>
    <button type="button" @click="increment">+1</button>
  </div>
</template>