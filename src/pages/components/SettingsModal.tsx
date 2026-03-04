import { useDisplayLang } from '../../context/LanguageContext'

interface SettingsModalProps {
  onClose: () => void
}

export default function SettingsModal({ onClose }: SettingsModalProps) {
  const { lang, setLang, t } = useDisplayLang()

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-sm border-4 border-yellow-500">
        <h2 className="text-xl font-bold mb-4 uppercase text-center border-b pb-2">
          {t('settings')}
        </h2>
        <div className="space-y-3">
          <p className="text-sm font-bold text-gray-500 uppercase">
            {t('select_lang')}:
          </p>
          {(['en', 'ku', 'badini', 'ar'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`w-full p-4 font-bold border-2 rounded ${
                lang === l
                  ? 'bg-black text-white border-black'
                  : 'bg-gray-100 text-gray-600 border-gray-300'
              }`}
              style={l !== 'en' ? { fontFamily: 'inherit' } : undefined}
            >
              {l === 'en' && 'English'}
              {l === 'ku' && 'کوردی سورانی'}
              {l === 'badini' && 'کوردی بادینی'}
              {l === 'ar' && 'العربية'}
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded uppercase"
        >
          {t('close')}
        </button>
      </div>
    </div>
  )
}
