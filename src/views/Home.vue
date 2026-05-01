<template>
  <div class="main">
    <img src="/src/assets/bookSearch.svg" alt="Home" style="width: 100px" />
    <h1>Book Search System</h1>
    <form @submit.prevent="handleSearch">
      <label for="searchInput">ISBNで検索:</label>
      <input
        type="text"
        id="searchInput"
        v-model="searchQuery"
        placeholder="例: 978-4-488-02782-7"
        required
      />
      <button type="submit">検索</button>
    </form>
    <div v-if="isLoading">Loading...</div>
    <div v-else>
      <div v-if="error">{{ error }}</div>
      <div v-if="book">
        <ul>
          <li><strong>タイトル:</strong> {{ book.title }}</li>
          <li><strong>著者:</strong> {{ book.author }}</li>
          <li><strong>出版社:</strong> {{ book.publisher }}</li>
          <li><strong>出版日:</strong> {{ book.pubdate }}</li>
          <li><strong>ISBN:</strong> {{ book.isbn }}</li>
        </ul>
        <img v-if="book.cover" :src="book.cover" :alt="book.title" style="max-width: 200px" />
      </div>
      <div v-else-if="searched">該当する書籍が見つかりませんでした。</div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { getBookByIsbn, type BookSummary } from "../searchBook";

export default defineComponent({
  name: "SearchBooks",
  setup() {
    const searchQuery = ref("");
    const isLoading = ref(false);
    const error = ref("");
    const book = ref<BookSummary | null>(null);
    const searched = ref(false);

    const handleSearch = async () => {
      try {
        isLoading.value = true;
        error.value = "";
        searched.value = false;
        book.value = await getBookByIsbn(searchQuery.value);
        searched.value = true;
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
      book,
      searched,
      handleSearch,
    };
  },
});
</script>
