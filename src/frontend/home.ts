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
