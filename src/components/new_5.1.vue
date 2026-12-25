<script setup>
import { ref } from "vue";
const a = ref("")
const b = ref("")
const check_a = ref(null)
const check_b = ref(null)
const x = ref("")
</script>

<template>
    <input type="number" v-model="a">
    <input type="number" v-model="b">
    <button @click="x = -(b/a); check_a = a; check_b = b">Результат</button>

    <div v-if="check_a !== null || check_b !== null">
        <div v-if="check_a === '' || check_b === ''">
            Поля не могут быть пустыми.
        </div>
        <div v-else-if="check_a == 0 && check_b == 0">
            Знак бесконечность.
        </div>
        <div v-else-if="check_a == 0">
            Здесь не будет корней.
        </div>
        <div v-else>
            <div>{{ x }}</div>
        </div>
    </div>
</template>
