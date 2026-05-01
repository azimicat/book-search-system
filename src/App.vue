<script setup lang="ts">
import { ref, provide } from "vue";

const homeResetSignal = ref(0);
provide("homeResetSignal", homeResetSignal);
</script>

<template>
  <div id="nav">
    <router-link :to="{ name: 'Home' }" @click="homeResetSignal++">
      <img src="/src/assets/bookSearch.svg" alt="Home" />
    </router-link>
    <router-link :to="{ name: 'About' }">About</router-link> |
    <router-link :to="{ name: 'List' }">List</router-link> |
    <router-link :to="{ name: 'Details' }">Details</router-link>
  </div>
  <router-view v-slot="{ Component }">
    <keep-alive include="SearchBooks">
      <component :is="Component" />
    </keep-alive>
  </router-view>
</template>
