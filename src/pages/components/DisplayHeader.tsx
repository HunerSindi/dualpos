import { useDisplayLang } from '../../context/LanguageContext'

interface DisplayHeaderProps {
  ticketNum: number
  customerName: string
  isLive?: boolean
}

export default function DisplayHeader({ ticketNum, customerName, isLive }: DisplayHeaderProps) {
  const { t } = useDisplayLang()

  return (
    <div className="bg-blue-600 h-13 px-4 flex justify-between items-center shadow-md border-b border-blue-800 text-white shrink-0 z-30 relative">
      <div className="flex items-center gap-3">
        {isLive && (
          <span className="flex items-center gap-1 rounded-full bg-green-500/30 px-1.5 py-0.5 text-[10px] font-medium text-green-200">
            <span className="size-1 rounded-full bg-green-400 animate-pulse" />
            Live
          </span>
        )}
        <p className="text-white bg-blue-800/50 px-2 py-1 rounded">
          {t('ticket_no')}
        </p>
        <p className="text-2xl font-black">#{ticketNum}</p>
      </div>
      <div className="flex items-center gap-3 text-right">
        <div className="flex items-center gap-3">
          <span className="font-bold text-white">{t('customer')} :</span>
          <span className="font-bold text-lg max-w-50" dir="auto">
            {customerName || t('guest')}
          </span>
        </div>
      </div>
    </div>
  )
}
