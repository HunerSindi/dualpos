import { useEffect, useRef, useState } from 'react'
import type { TicketResponse } from '../types/ticket'
import { LanguageProvider, useDisplayLang } from '../context/LanguageContext'
import DisplayHeader from './components/DisplayHeader'
import DisplayTable from './components/DisplayTable'
import DisplaySidebar from './components/DisplaySidebar'

const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
const ACTIVETICKET_URL = API_BASE ? `${API_BASE}/activeticket` : '/activeticket'
const RECONNECT_INITIAL_MS = 2000
const RECONNECT_MAX_MS = 30000

function DisplayScreen() {
  const { t } = useDisplayLang()
  const [data, setData] = useState<TicketResponse | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isLive, setIsLive] = useState(false)
  const lastDataString = useRef<string>('')
  const reconnectTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reconnectDelay = useRef(RECONNECT_INITIAL_MS)

  useEffect(() => {
    let eventSource: EventSource | null = null

    const connect = () => {
      eventSource = new EventSource(ACTIVETICKET_URL)

      eventSource.onopen = () => {
        setIsLive(true)
        reconnectDelay.current = RECONNECT_INITIAL_MS
        if (reconnectTimeout.current) {
          clearTimeout(reconnectTimeout.current)
          reconnectTimeout.current = null
        }
      }

      eventSource.onmessage = (event: MessageEvent<string>) => {
        try {
          if (event.data !== lastDataString.current) {
            lastDataString.current = event.data
            const parsed: TicketResponse = JSON.parse(event.data)
            setData(parsed)
            setIsLoaded(true)
          }
        } catch (e) {
          console.error('Error parsing activeticket data', e)
        }
      }

      eventSource.onerror = () => {
        eventSource?.close()
        eventSource = null
        setIsLive(false)
        if (reconnectTimeout.current == null) {
          const delay = reconnectDelay.current
          reconnectDelay.current = Math.min(RECONNECT_MAX_MS, delay * 2)
          reconnectTimeout.current = setTimeout(() => {
            reconnectTimeout.current = null
            connect()
          }, delay)
        }
      }
    }

    connect()

    return () => {
      eventSource?.close()
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current)
    }
  }, [])

  if (!isLoaded && !data) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 custom-font">
        <p className="text-gray-400">Connecting…</p>
      </div>
    )
  }

  const isCartEmpty = !data?.items || data.items.length === 0

  if (data && isCartEmpty) {
    return (
      <div className="flex h-screen flex-col bg-blue-600 text-white custom-font">
        {isLive && (
          <div className="absolute top-2 right-2 flex items-center gap-1.5 rounded-full bg-green-500/20 px-2 py-1 text-xs font-medium text-green-200">
            <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
            Live
          </div>
        )}
        <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in duration-500">
          <h1 className="text-7xl font-bold tracking-tighter mb-4 text-center drop-shadow-md">
            {t('welcome')}
          </h1>
          <p className="text-2xl opacity-90 uppercase font-semibold">
            {t('next_customer')}
          </p>
        </div>
      </div>
    )
  }

  const receipt = data?.receipt
  const final = receipt?.final_amount ?? 0
  const discount = receipt?.discount_value ?? 0
  const totalNet = final

  return (
    <div className="flex flex-col h-screen bg-gray-100 overflow-hidden custom-font">
      <DisplayHeader
        ticketNum={receipt?.ticket_num ?? 0}
        customerName={data?.customer_name ?? ''}
        isLive={isLive}
      />
      <div className="flex flex-1 overflow-hidden">
        <DisplaySidebar total={totalNet} final={final} discount={discount} />
        <div className="flex-1 bg-white relative">
          <div className="absolute inset-0 overflow-hidden p-2">
            <DisplayTable items={data?.items ?? []} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function IndexPage() {
  return (
    <LanguageProvider>
      <DisplayScreen />
    </LanguageProvider>
  )
}
