<!--<script src="../frontend/home.ts"></script>-->
<template>
  <div id="main">
    <Header />
    <Search />
    <Result />
  </div>
  <div>
    <p>{{ search_type }}</p>
  </div>
</template>

<script>
import Header from "../components/Header.vue";
import Search from "../components/Search.vue";
import Result from "../components/Result.vue";
export default {
  components: {
    Header,
    Search,
    Result,
  },
};
</script>
