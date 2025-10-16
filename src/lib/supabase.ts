import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para o banco de dados
export interface DatabaseClient {
  id: string
  name: string
  email: string
  phone: string
  address: string
  notes: string
  created_at: string
  updated_at: string
}

export interface DatabaseTransaction {
  id: string
  type: 'entrada' | 'saida'
  description: string
  amount: number
  date: string
  category: string
  status: 'pago' | 'pendente' | 'atrasado'
  cost_type?: 'fixo' | 'variavel'
  client_id?: string
  created_at: string
  updated_at: string
}