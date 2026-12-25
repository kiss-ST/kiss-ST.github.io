<script setup>
import { ref } from "vue";
const inp = ref("")
const inp_check = ref(null)
let del = 2
const mnoj = ref([])

function lala() {
    del = 2
    mnoj.value = []
    let x = inp.value
    if (x === '' || x <= 0 || x % 1 != 0){
        return
    }
    while (x > 1) {
        if (x % del == 0) {
            mnoj.value.push(del)
            x = x / del
        } else {
            del += 1
        }
    }
}
</script>

<template>
    <input type="number" v-model="inp">
    <button @click="inp_check = inp; lala()">Результат</button>

    <div v-if="inp_check !== null">
        <div v-if="inp_check === ''">
            Поля не могут быть пустыми.
        </div>
        <div v-else-if="inp_check <= 0 || inp_check % 1 != 0">
            Число должно быть больше 0 и целое.
        </div>
        <div v-else-if="inp_check == 1">
            Такое мы не разложим..
        </div>
        <div v-else>
            {{ inp_check }}
            {{ mnoj }}
        </div>
    </div>
</template>