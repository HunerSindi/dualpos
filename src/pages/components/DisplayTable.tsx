import { useState } from 'react'
import type { CartItem } from '../../types/ticket'
import { useDisplayLang } from '../../context/LanguageContext'
import SettingsModal from './SettingsModal'

interface DisplayTableProps {
  items: CartItem[]
}

export default function DisplayTable({ items }: DisplayTableProps) {
  const { t } = useDisplayLang()
  const [showSettings, setShowSettings] = useState(false)
  const sortedItems = [...items].reverse()

  if (items.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center bg-gray-50 border-gray-400 h-full">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-400 text-3xl font-bold animate-pulse">...</p>
          <div
            className="h-20 w-full absolute bottom-0"
            onDoubleClick={() => setShowSettings(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setShowSettings(true)}
            aria-label="Open settings"
          />
        </div>
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full w-full bg-white shadow-inner border-gray-400">
      <div className="shrink-0 bg-gray-300">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr>
              <th className="w-[45%] border-2 border-black py-3 px-4 text-center text-lg font-black uppercase text-black">
                {t('item')}
              </th>
              <th className="w-[15%] border-2 border-black py-3 px-2 text-center text-lg font-black uppercase text-black">
                {t('qty')}
              </th>
              <th className="w-[20%] border-2 border-black py-3 px-2 text-center text-lg font-black uppercase text-black">
                {t('price')}
              </th>
              <th className="w-[20%] border-2 border-black py-3 px-4 text-center text-lg font-black uppercase text-black">
                {t('total')}
              </th>
            </tr>
          </thead>
        </table>
      </div>
      <div className="flex-1 overflow-y-auto bg-white">
        <table className="w-full table-fixed border-collapse">
          <tbody>
            {sortedItems.map((item, idx) => (
              <tr
                key={idx}
                className="hover:bg-blue-50 transition-colors text-lg even:bg-gray-50"
              >
                <td
                  className="w-[45%] border-2 border-t-0 border-black py-3 px-4 font-bold text-gray-900 align-top text-center"
                  dir="auto"
                >
                  {item.name}
                </td>
                <td className="w-[15%] border-2 border-t-0 border-black py-3 px-2 text-center align-top">
                  <span className="inline-block bg-white border-2 border-gray-500 rounded px-3 py-0.5 font-bold font-mono text-black shadow-sm">
                    {item.qty}
                  </span>
                </td>
                <td className="w-[20%] border-2 border-t-0 border-black py-3 px-2 text-center font-mono text-gray-800 font-bold align-top">
                  {item.price.toLocaleString()}
                </td>
                <td className="w-[20%] border-2 border-t-0 border-black py-3 px-4 text-center font-mono font-black text-black align-top">
                  {item.subtotal.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        onDoubleClick={() => setShowSettings(true)}
        className="shrink-0 bg-gray-100 border-t-2 border-gray-400 p-2 text-center select-none cursor-pointer hover:bg-gray-200 transition-colors"
        title="Double click for settings"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setShowSettings(true)}
      >
        <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">
          Developed by Huner Sindi •{' '}
          <span className="font-bold text-gray-700">+964 750 494 8861</span>
        </p>
      </div>
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  )
}
