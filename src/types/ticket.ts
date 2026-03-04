export interface CartItem {
  name: string
  price: number
  qty: number
  subtotal: number
}

export interface Receipt {
  id?: number
  ticket_num: number
  discount_value: number
  paid_amount?: number
  final_amount: number
  total_amount?: number
}

export interface TicketResponse {
  active: boolean
  customer_name: string
  items: CartItem[]
  receipt: Receipt
}
