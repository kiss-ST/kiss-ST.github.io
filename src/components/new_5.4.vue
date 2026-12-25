<script setup>
import { ref } from "vue";
const inp_num = ref("")
const inp_num_check = ref(null)
const num_sys = ref(2)
const num_new_sys = ref(2)
const result = ref("")

function v_des(num, sys){
    let result = 0
    let temp = num
    let step = 1
    
    while (temp > 0) {
        let ostatok = temp % 10
        result = result + (ostatok * step)
        temp = Math.floor(temp / 10)
        step = step * sys
    }
    return result
}

function is_des(num, new_sys) {
    let result = ""
    let ost = 0
    while (num != 0) {
        ost = num % new_sys
        num = Math.floor(num / new_sys)
        result = ost + result
    }
    return result
}

function checkchislo(num, sys) {
    let temp = num
    while (temp > 0) {
        let ostatok = temp % 10
        if (ostatok >= sys) {
            return false
        }
        temp = Math.floor(temp / 10)
    }
    return true
}

function calculator() {
    inp_num_check.value = inp_num.value
    result.value = ""

    if (inp_num_check.value === '' || inp_num_check.value % 1 != 0 || Number(inp_num_check.value) == 0) {
        return
    }

    let chislo = Number(inp_num_check.value)
    let minus = ""
    
    if (chislo < 0) { 
        minus = "-"   
        chislo = chislo * -1 
    }

    if (!checkchislo(chislo, num_sys.value)) {
        return
    }

    let des = v_des(chislo, num_sys.value)
    result.value = minus + is_des(des, num_new_sys.value)
}
</script>

<template>
    <input type="number" v-model="inp_num">
    
    <select v-model="num_sys">
        <option :value="2">2</option>
        <option :value="3">3</option>
        <option :value="4">4</option>
        <option :value="5">5</option>
        <option :value="6">6</option>
        <option :value="7">7</option>
        <option :value="8">8</option>
        <option :value="9">9</option>
        <option :value="10">10</option>
    </select>
    
    <select v-model="num_new_sys">
        <option :value="2">2</option>
        <option :value="3">3</option>
        <option :value="4">4</option>
        <option :value="5">5</option>
        <option :value="6">6</option>
        <option :value="7">7</option>
        <option :value="8">8</option>
        <option :value="9">9</option>
        <option :value="10">10</option>
    </select>
    
    <button @click="calculator()">Результат</button>

    <div v-if="inp_num_check !== null">
        <div v-if="inp_num_check === ''">
            Поля не могут быть пустыми.
        </div>
        <div v-else-if="inp_num_check % 1 != 0">
            Введи целое число!!!!!!!!
        </div>
        <div v-else-if="Number(inp_num_check) == 0">
            Везде ноль.
        </div>
        <div v-else-if="result !== ''">
            {{ result }}
        </div>
        <div v-else>
            Ну и че это, нормально пиши...
        </div>
    </div>
</template>