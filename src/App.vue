<template>
  <div id="nav">
    <router-link v-bind:to="{ name: 'Home' }">
      <img src="/src/assets/bookSearch.svg" alt="Home" />
    </router-link>
    <router-link v-bind:to="{ name: 'About' }">About</router-link> |
    <router-link v-bind:to="{ name: 'List' }">List</router-link> |
    <router-link v-bind:to="{ name: 'Details' }">Details</router-link>
  </div>
  <router-view />
</template>
