<script setup>
import { ref } from "vue";
const a = ref("")
const b = ref("")
const c = ref("")
const x1 = ref("")
const x2 = ref("")
const D = ref("")
const D_check = ref(null)
</script>

<template>
    <input type="number" v-model="a">
    <input type="number" v-model="b">
    <input type="number" v-model="c">
    <button @click="
        D = b ** 2 - 4 * a * c;
        D_check = D;
        if (D >= 0 && a != 0) {
            x1 = ((-b) + Math.sqrt(D)) / (2 * a);
            x2 = ((-b) - Math.sqrt(D)) / (2 * a);
        }
    ">Результат</button>

    <div v-if="D_check !== null">
        <div v-if="a === '' || b === '' || c === ''">
            Поля не могут быть пустыми.
        </div>
        <div v-else-if="a == 0 && b == 0 && c == 0" >
            Бесконечно решений
        </div>
        <div v-else-if="a == 0 && b == 0" >
            Решения нет
        </div>
        <div v-else-if="a == 0" >
            a = 0, уравнение уже не квадратное
        </div>
        <div v-else-if="D_check < 0">
            Корней нема
        </div>
        <div v-else-if="D_check == 0">
            {{ x1 }}
        </div>
        <div v-else>
            <div>{{ x1 }}</div>
            <div>{{ x2 }}</div>
        </div>
    </div>
</template>