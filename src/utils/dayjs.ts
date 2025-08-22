import { Dayjs } from "dayjs";
import dayjs from "../config/dayjs";

export const getLocaleDayNames = (locale: string) => {
    const names: string[] = []

    for (let i = 0; i <= 6; i++) {
        const name = dayjs().day(i).locale(locale).format('ddd')
        names.push(name)
    }
    
    return names
}

export const getDatesOfCurrentMonthWithOffset = (firstDateOfMonth: Dayjs) => {
    const days: Array<number | null> = []

    for (let i = 1; i < firstDateOfMonth.day() + 1; i++) {
        days.push(null)
    }

    for (let i = 1; i <= firstDateOfMonth.daysInMonth(); i++) {
        days.push(i)
    }

    return days
}
