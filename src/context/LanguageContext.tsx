import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type Lang = 'en' | 'ku' | 'badini' | 'ar'

const translations: Record<
  Lang,
  Record<
    | 'welcome'
    | 'next_customer'
    | 'ticket_no'
    | 'customer'
    | 'guest'
    | 'total'
    | 'subtotal'
    | 'discount'
    | 'item'
    | 'qty'
    | 'price'
    | 'settings'
    | 'select_lang'
    | 'close'
    | 'developer',
    string
  >
> = {
  en: {
    welcome: 'Welcome',
    next_customer: 'Next customer please',
    ticket_no: 'Ticket No',
    customer: 'Customer',
    guest: 'Guest',
    total: 'Total',
    subtotal: 'Subtotal',
    discount: 'Discount',
    item: 'Item',
    qty: 'Qty',
    price: 'Price',
    settings: 'Settings',
    select_lang: 'Select language',
    close: 'Close',
    developer: 'Developer',
  },
  ku: {
    welcome: 'بەخێربێن',
    next_customer: 'کڕیارێکی تر',
    ticket_no: 'ژمارەی تیکت',
    customer: 'کڕیار',
    guest: 'میوان',
    total: 'کۆ',
    subtotal: 'کۆی ناوەندی',
    discount: 'داشکاندن',
    item: 'بەرهەم',
    qty: 'ژمارە',
    price: 'نرخ',
    settings: 'ڕێکخستنەکان',
    select_lang: 'زمان هەڵبژێرە',
    close: 'داخستن',
    developer: 'گەشەپێدەر',
  },
  badini: {
    welcome: 'بەخێربێن',
    next_customer: 'کڕیارێکی تر',
    ticket_no: 'ژمارەی تیکت',
    customer: 'کڕیار',
    guest: 'میوان',
    total: 'کۆ',
    subtotal: 'کۆی ناوەندی',
    discount: 'داشکاندن',
    item: 'بەرهەم',
    qty: 'ژمارە',
    price: 'نرخ',
    settings: 'ڕێکخستنەکان',
    select_lang: 'زمان هەڵبژێرە',
    close: 'داخستن',
    developer: 'گەشەپێدەر',
  },
  ar: {
    welcome: 'مرحباً',
    next_customer: 'عميل التالي',
    ticket_no: 'رقم التذكرة',
    customer: 'العميل',
    guest: 'ضيف',
    total: 'المجموع',
    subtotal: 'المجموع الفرعي',
    discount: 'الخصم',
    item: 'الصنف',
    qty: 'الكمية',
    price: 'السعر',
    settings: 'الإعدادات',
    select_lang: 'اختر اللغة',
    close: 'إغلاق',
    developer: 'المطور',
  },
}

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: keyof (typeof translations)['en']) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')
  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const t = useCallback(
    (key: keyof (typeof translations)['en']) => translations[lang][key] ?? key,
    [lang],
  )
  const value = useMemo(
    () => ({ lang, setLang, t }),
    [lang, setLang, t],
  )
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useDisplayLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useDisplayLang must be used within LanguageProvider')
  return ctx
}
