<template>
  <form id="search">
    <div>
      <input
        type="radio"
        name="search_type"
        value="isbn10"
        checked
        v-model="search_type"
      />
      <label name="isbn10">ISBN10</label>
      <input
        type="radio"
        name="search_type"
        value="title"
        v-model="search_type"
      />
      <label name="title">本のタイトル（完全一致）</label>
    </div>
    <div>
      <input type="text" name="isbn10" length="10" value="ISBN10" />
    </div>
    <div>
      <input type="text" name="title" value="本のタイトル（完全一致）" disabled />
    </div>
  </form>
</template>
