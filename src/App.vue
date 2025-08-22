<script setup lang="ts">
import Calendar from './components/Calendar.vue';
import { ref } from 'vue';
import { locales } from './config/dayjs';

const date = ref<string>('')
const isOpened = ref<boolean>(false)
const selectedDate = ref<string>('')
const locale = ref<string>('en')

const openCalendar = () => {
  isOpened.value = true
}

const closeCalendar = () => {
  isOpened.value = false
  selectedDate.value = ''
}

const selectDate = (date: string) => {
  selectedDate.value = date
}
</script>

<template>
  <section class="section">
    <div class="block">
      <input
        type="text"
        v-model="date"
        placeholder='YYYY-MM-DD'
      />
      <button
        type="button"
        @click="openCalendar"
      >
        Open calendar
      </button>
      <button
        type="button"
        @click="closeCalendar"
      >
        Close calendar
      </button>
    </div>
    <div class="block">
      <select v-model="locale">
        <option
          v-for="locale in locales"
          :key="locale"
        >
          {{ locale }}
        </option>
      </select>
      <div>Selected date: {{ selectedDate }}</div>
    </div>
    <Calendar
      v-if="isOpened"
      :initial-date="date"
      :locale="locale"
      @on-date-click="selectDate"
    />
  </section>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.block {
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
