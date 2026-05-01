<template>
  <div class="main">
    <img src="/src/assets/bookSearch.svg" alt="Home" style="width: 100px" />
    <h1>Book Search System</h1>
    <form @submit.prevent="handleSearch">
      <label for="searchInput">書籍を検索:</label>
      <input type="text" id="searchInput" v-model="searchQuery" required />
      <button type="submit">検索</button>
    </form>
    <div v-if="isLoading">Loading...</div>
    <div v-else>
      <div v-if="error">{{ error }}</div>
      <ul>
        <li v-for="book in books" :key="book.isbn">
          {{ book.title }} / {{ book.author }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { searchBooks, type BookSummary } from "../searchBook";

export default defineComponent({
  name: "SearchBooks",
  setup() {
    const searchQuery = ref("");
    const isLoading = ref(false);
    const error = ref("");
    const books = ref<BookSummary[]>([]);

    const handleSearch = async () => {
      try {
        isLoading.value = true;
        error.value = "";
        books.value = await searchBooks(searchQuery.value);
      } catch (err) {
        error.value = err instanceof Error ? err.message : String(err);
      } finally {
        isLoading.value = false;
      }
    };

    return {
      searchQuery,
      isLoading,
      error,
      books,
      handleSearch,
    };
  },
});
</script>
