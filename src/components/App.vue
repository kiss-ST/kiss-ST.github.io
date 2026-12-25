<script setup>
import new_5 from './new_5.1.vue';
import new_52 from './new_5.2.vue';
import new_53 from './new_5.3.vue';
import new_54 from './new_5.4.vue';
import {ref} from "vue";

const page = ref("")
</script>

<template>
  <div v-if="page === ''" class="menu">
    <button @click="page = 'lin'">Здесь линейное уравнение</button>
    <button @click="page = 'cvad'">Здесь квадратное уравнениее</button>
    <button @click="page = 'mnoj'">Здесь множители</button>
    <button @click="page = 'syst'">Здесь система счесления</button>
  </div>

  <div v-else-if="page === 'lin'" class="page">
    <new_5 />
    <button class="back" @click="page = ''">Вернуться на главную</button>
  </div>

  <div v-else-if="page === 'cvad'" class="page">
    <new_52 />
    <button class="back" @click="page = ''">Вернуться на главную</button>
  </div>

  <div v-else-if="page === 'mnoj'" class="page">
    <new_53 />
    <button class="back" @click="page = ''">Вернуться на главную</button>
  </div>

  <div v-else-if="page === 'syst'" class="page">
    <new_54 />
    <button class="back" @click="page = ''">Вернуться на главную</button>
  </div>
</template>

<style>
body {
    font-family: Arial, sans-serif;
    background: #f5f7fa;
    padding: 20px;
}

input, select, button {
    font-size: 15px;
    padding: 6px 10px;
    margin: 4px;
}

button {
    background: #4f8cff;
    color: white;
    border: none;
    cursor: pointer;
}

.menu {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin-top: 40px;
}

.page {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
}

.back {
    margin-top: 10px;
}
</style>