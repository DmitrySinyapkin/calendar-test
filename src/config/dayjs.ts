import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/ru';
import 'dayjs/locale/de';
import 'dayjs/locale/fr';

export const locales = [
    'en',
    'ru',
    'de',
    'fr'
]

dayjs.extend(localizedFormat)

export default dayjs
