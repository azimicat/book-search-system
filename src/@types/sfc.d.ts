// https://github.com/vuejs/core/issues/2627
declare module '*.vue' { // NOTE: ts-loader
  import { defineComponent } from 'vue';

  const component: ReturnType<typeof defineComponent>;
  export default component;
}
