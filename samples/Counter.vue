<template>
  <div class="counter" :class="{ 'counter--max': isMax }">
    <h1>{{ title }}</h1>
    <p v-if="count === 0">Click to start counting.</p>
    <p v-else>Count: {{ count }} / {{ max }}</p>
    <ul>
      <li v-for="item in history" :key="item.id">{{ item.label }}</li>
    </ul>
    <BaseButton :disabled="isMax" @click="increment">Add one</BaseButton>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import BaseButton from "./BaseButton.vue";

interface Entry {
  id: number;
  label: string;
}

const props = withDefaults(defineProps<{ title: string; max?: number }>(), {
  max: 10,
});

const count = ref(0);
const history = ref<Entry[]>([]);
const isMax = computed(() => count.value >= props.max);

function increment(): void {
  if (isMax.value) return;
  count.value++;
  history.value.push({ id: Date.now(), label: `Reached ${count.value}` });
}
</script>

<style scoped>
.counter {
  padding: 1.5rem;
  border-radius: 8px;
}

.counter--max h1 {
  color: #74c69d;
}
</style>
