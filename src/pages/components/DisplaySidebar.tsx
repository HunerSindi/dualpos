import { useDisplayLang } from '../../context/LanguageContext'

interface DisplaySidebarProps {
  total: number
  final: number
  discount: number
}

export default function DisplaySidebar({ total, final, discount }: DisplaySidebarProps) {
  const { t } = useDisplayLang()

  return (
    <div className="w-80 bg-gray-900 text-white flex flex-col h-full shrink-0 shadow-xl z-20">
      <div className="flex-1 p-6 flex flex-col gap-6 pt-10">
        <div className="border-b border-gray-700 pb-4">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            {t('total')}
          </div>
          <div className="text-2xl text-gray-200">
            {(total + discount).toLocaleString()}
          </div>
        </div>
        <div className="border-b border-gray-700 pb-4">
          <div className="text-xs font-bold text-red-400 uppercase mb-1">
            {t('discount')}
          </div>
          <div className="text-2xl text-red-400">
            -{discount.toLocaleString()}
          </div>
        </div>
      </div>
      <div className="bg-blue-600 p-6 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] relative">
        <div className="text-sm font-bold text-blue-200 uppercase mb-1">
          {t('subtotal')}
        </div>
        <div className="text-5xl font-black tracking-tighter leading-none">
          {final.toLocaleString()}
        </div>
      </div>
    </div>
  )
}
