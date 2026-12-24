<script setup lang="ts">
import { RouterView } from 'vue-router';
import 'devextreme/dist/css/dx.fluent-next.blue.light.css';
</script>

<template>
  <div
    class="main"
    id="root"
  >
    <RouterView/>
  </div>
</template>
<style>
#root {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-rows: auto auto;
  gap: 24px 40px;
  min-width: 720px;
  max-width: 900px;
  margin: auto;
}
</style>
