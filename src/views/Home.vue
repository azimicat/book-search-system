<template>
  <div class="main">
    <img src="/src/assets/bookSearch.svg" alt="Home" style="width: 100px" />
    <h1>Book Search System</h1>
    <form @submit.prevent="handleSearch">
      <label for="searchInput">書籍を検索:</label>
      <input
        type="text"
        id="searchInput"
        v-model="searchQuery"
        placeholder="タイトルを入力"
        required
      />
      <button type="submit">検索</button>
    </form>
    <div v-if="isLoading">Loading...</div>
    <div v-else>
      <div v-if="error">{{ error }}</div>
      <ul v-if="results.length > 0" class="result-list">
        <li
          v-for="book in results"
          :key="book.googleId"
          class="result-item"
          @click="goToDetail(book)"
        >
          <img v-if="book.thumbnail" :src="book.thumbnail" :alt="book.title" />
          <div class="result-info">
            <div class="result-title">{{ book.title }}</div>
            <div class="result-author">{{ book.author }}</div>
          </div>
        </li>
      </ul>
      <div v-else-if="searched">該当する書籍が見つかりませんでした。</div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, inject, watch, type Ref } from "vue";
import { useRouter } from "vue-router";
import { searchByTitle, type SearchResult } from "../searchBook";

export default defineComponent({
  name: "SearchBooks",
  setup() {
    const router = useRouter();
    const searchQuery = ref("");
    const isLoading = ref(false);
    const error = ref("");
    const results = ref<SearchResult[]>([]);
    const searched = ref(false);

    const handleSearch = async () => {
      try {
        isLoading.value = true;
        error.value = "";
        searched.value = false;
        results.value = await searchByTitle(searchQuery.value);
        searched.value = true;
      } catch (err) {
        error.value = err instanceof Error ? err.message : String(err);
      } finally {
        isLoading.value = false;
      }
    };

    const resetSearch = () => {
      searchQuery.value = "";
      results.value = [];
      searched.value = false;
      error.value = "";
    };

    const homeResetSignal = inject<Ref<number>>("homeResetSignal");
    if (homeResetSignal) watch(homeResetSignal, resetSearch);

    const goToDetail = (book: SearchResult) => {
      if (!book.isbn) {
        error.value = "この書籍はISBNが登録されていないため詳細を取得できません。";
        return;
      }
      router.push({ name: "Details", query: { isbn: book.isbn } });
    };

    return {
      searchQuery,
      isLoading,
      error,
      results,
      searched,
      handleSearch,
      goToDetail,
    };
  },
});
</script>

<style scoped>
.result-list {
  list-style: none;
  padding: 0;
  max-width: 600px;
  margin: 1rem auto;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border-bottom: 1px solid #ddd;
  cursor: pointer;
}

.result-item:hover {
  background-color: #f5f5f5;
}

.result-item img {
  width: 50px;
  height: auto;
  flex-shrink: 0;
}

.result-title {
  font-weight: bold;
}

.result-author {
  font-size: 0.9em;
  color: #666;
}
</style>
