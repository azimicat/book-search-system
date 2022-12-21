import { default as axios } from "axios";

const url = "https://api.openbd.jp/v1/get?isbn=978-4-488-02782-7";
axios
  .get(url)
  .then(function (response: any) {
    console.log(response.data);
  })
  .catch(function (error: any) {
    console.log("*** error ***");
    console.log(error);
  })
  .then(function () {
    console.log("*** end ***");
  });
