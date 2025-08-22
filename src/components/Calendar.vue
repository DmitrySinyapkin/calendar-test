<script setup lang="ts">
import dayjs from '../config/dayjs'
import { Dayjs } from 'dayjs';
import { ref, computed } from 'vue';
import { getLocaleDayNames, getDatesOfCurrentMonthWithOffset } from '../utils/dayjs';

interface Props {
    initialDate?: string
    locale?: string
}

const {
    initialDate,
    locale = 'en'
} = defineProps<Props>()

const emit = defineEmits(['onDateClick'])

const currentDate = ref<Dayjs>(dayjs(initialDate).isValid() ? dayjs(initialDate) : dayjs())
const currentMonth = ref<Dayjs>(currentDate.value.set('date', 1))

const dayNames = computed(() => getLocaleDayNames(locale))
const dates = computed(() => getDatesOfCurrentMonthWithOffset(currentMonth.value))

const showPrevMonth = () => {
    currentMonth.value = currentMonth.value.subtract(1, 'month')
}

const showNextMonth = () => {
    currentMonth.value = currentMonth.value.add(1, 'month')
}

const onDateClick = (date: number) => {
    currentDate.value = currentMonth.value.set('date', date)
    emit('onDateClick', currentDate.value.format('YYYY-MM-DD'))
}
</script>

<template>
    <div class="calendar">
        <div class="month-switch">
            <button
                type="button"
                class="calendar__button"
                @click="showPrevMonth"
            >
                &#10094;
            </button>
            <div>{{ currentMonth.locale(locale).format('MMM YYYY') }}</div>
            <button
                type="button"
                class="calendar__button"
                @click="showNextMonth"
            >
                &#10095;
            </button>
        </div>
        
        <div class="dates">
            <div
                v-for="dayName in dayNames"
                :key="dayName"
                class="dates__cell"
            >
                {{ dayName }}
            </div>
            <template
                v-for="(date, index) in dates"
                :key="index"
            >
                <button
                    v-if="date"
                    type="button"
                    class="calendar__button"
                    :class="{ 'dates__cell_selected': currentMonth.set('date', date).isSame(currentDate) }"
                    @click="onDateClick(date)"
                >
                    {{ date }}
                </button>
                <div v-else></div>
            </template>
        </div>
    </div>
</template>

<style scoped>
.calendar {
    width: 500px;
    padding: 4px;
    background: var(--color-bg);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.month-switch {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.calendar__button {
    border: none;
    outline: none;
    background: var(--color-bg);
}

.dates {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
}

.dates__cell {
    display: flex;
    justify-content: center;
    align-items: center;
}

.dates__cell_selected {
    border: 2px solid var(--color-selected);
}
</style>
