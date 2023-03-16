<script lang="ts">
const radioIsbn10 = <HTMLInputElement>(
  document.querySelector("[data-type='isbn']")
);
const radioTitle = <HTMLInputElement>(
  document.querySelector("[data-type='title']")
);
const textIsbn10 = <HTMLInputElement>(
  document.querySelector("input[name='isbn10']")
);
const textTitle = <HTMLInputElement>(
  document.querySelector("input[name='title']")
);

const selectIsbn10 = () => {
  radioIsbn10.checked = true;
  textIsbn10.disabled = false;
  radioTitle.checked = false;
  textIsbn10.disabled = true;
};

const selectTitle = () => {
  radioIsbn10.checked = false;
  textIsbn10.disabled = true;
  radioTitle.checked = true;
  textIsbn10.disabled = false;
};

radioIsbn10.addEventListener('change', (e) => {
    console.log(e)
})

</script>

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
      <input
        type="text"
        name="title"
        value="本のタイトル（完全一致）"
        disabled
      />
    </div>
  </form>
</template>
