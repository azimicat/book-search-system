<template>
  <div class="main">
    <div v-if="isLoading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else-if="book" class="detail">
      <h2>{{ book.title }}</h2>
      <img :src="book.cover" :alt="book.title" class="cover" @error="(e) => (e.target as HTMLImageElement).style.display = 'none'" />
      <table>
        <tbody>
          <tr><th>著者</th><td>{{ book.author }}</td></tr>
          <tr><th>出版社</th><td>{{ book.publisher }}</td></tr>
          <tr><th>出版日</th><td>{{ book.pubdate }}</td></tr>
          <tr><th>ISBN</th><td>{{ book.isbn }}</td></tr>
        </tbody>
      </table>
    </div>
    <div v-else>書籍情報が見つかりませんでした。</div>
    <router-link :to="{ name: 'Home' }">← 検索に戻る</router-link>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getBookByIsbn, type BookDetail } from "../searchBook";

export default defineComponent({
  name: "ShowDetails",
  setup() {
    const route = useRoute();
    const isLoading = ref(false);
    const error = ref("");
    const book = ref<BookDetail | null>(null);

    onMounted(async () => {
      const isbn = route.query.isbn as string;
      if (!isbn) {
        error.value = "ISBNが指定されていません。";
        return;
      }
      try {
        isLoading.value = true;
        book.value = await getBookByIsbn(isbn);
      } catch (err) {
        error.value = err instanceof Error ? err.message : String(err);
      } finally {
        isLoading.value = false;
      }
    });

    return { isLoading, error, book };
  },
});
</script>

<style scoped>
.detail {
  max-width: 500px;
  margin: 1rem auto;
  text-align: left;
}

.cover {
  max-width: 150px;
  display: block;
  margin-bottom: 1rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

th, td {
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid #ddd;
  text-align: left;
}

th {
  width: 6em;
  color: #555;
}

a {
  display: inline-block;
  margin-top: 1.5rem;
}
</style>
