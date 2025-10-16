"use client"

import { useState } from 'react'
import { Calendar, Users, Briefcase, FileText, DollarSign, Receipt, BarChart3, Menu, X, Plus, Search, Filter, Bell, Settings, LogOut, User, ChevronDown, TrendingUp, TrendingDown, Clock, CheckCircle, AlertCircle, XCircle, Edit, Trash2, Eye, Download, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

// Tipos de dados
interface User {
  id: string
  name: string
  email: string
  role: 'cliente' | 'funcionario' | 'gerente' | 'proprietario'
  avatar?: string
}

interface Client {
  id: string
  name: string
  email: string
  phone: string
  address: string
  notes: string
  totalServices: number
  totalSpent: number
  lastService: string
}

interface Service {
  id: string
  name: string
  description: string
  cost: number
  price: number
  duration: number
}

interface Appointment {
  id: string
  clientId: string
  serviceId: string
  date: string
  time: string
  status: 'agendado' | 'confirmado' | 'concluido' | 'cancelado'
  notes: string
}

interface Quote {
  id: string
  clientId: string
  services: string[]
  total: number
  status: 'pendente' | 'aprovado' | 'rejeitado'
  validUntil: string
  notes: string
  createdAt: string
}

interface Transaction {
  id: string
  type: 'entrada' | 'saida'
  description: string
  amount: number
  date: string
  category: string
  status: 'pago' | 'pendente' | 'atrasado'
  costType?: 'fixo' | 'variavel'
  clientId?: string
}

interface Receipt {
  id: string
  clientId: string
  appointmentId: string
  amount: number
  date: string
  services: string[]
  receiptNumber: string
}

export default function OverDashboard() {
  const [currentUser] = useState<User>({
    id: '1',
    name: 'João Silva',
    email: 'joao@over.com',
    role: 'proprietario'
  })

  const [activeSection, setActiveSection] = useState('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [transactionFilter, setTransactionFilter] = useState('todos')

  // Estados para modais
  const [newTransactionOpen, setNewTransactionOpen] = useState(false)
  const [newAppointmentOpen, setNewAppointmentOpen] = useState(false)
  const [newClientOpen, setNewClientOpen] = useState(false)
  const [newServiceOpen, setNewServiceOpen] = useState(false)
  const [newQuoteOpen, setNewQuoteOpen] = useState(false)
  const [newReceiptOpen, setNewReceiptOpen] = useState(false)

  // Estados para formulários
  const [appointmentForm, setAppointmentForm] = useState({
    clientId: '',
    serviceId: '',
    date: '',
    time: '',
    notes: ''
  })

  const [clientForm, setClientForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  })

  const [serviceForm, setServiceForm] = useState({
    name: '',
    description: '',
    cost: '',
    price: '',
    duration: ''
  })

  const [quoteForm, setQuoteForm] = useState({
    clientId: '',
    services: [] as string[],
    validUntil: '',
    notes: ''
  })

  const [receiptForm, setReceiptForm] = useState({
    clientId: '',
    appointmentId: '',
    services: [] as string[],
    amount: ''
  })

  const [transactionForm, setTransactionForm] = useState({
    type: '',
    description: '',
    amount: '',
    category: '',
    costType: '',
    clientId: '',
    date: ''
  })

  // Dados mockados (agora com estados para permitir adição)
  const [clients, setClients] = useState<Client[]>([
    {
      id: '1',
      name: 'Maria Santos',
      email: 'maria@email.com',
      phone: '(11) 99999-9999',
      address: 'Rua das Flores, 123',
      notes: 'Cliente VIP, prefere horários matutinos',
      totalServices: 15,
      totalSpent: 2500,
      lastService: '2024-01-15'
    },
    {
      id: '2',
      name: 'Carlos Oliveira',
      email: 'carlos@email.com',
      phone: '(11) 88888-8888',
      address: 'Av. Principal, 456',
      notes: 'Novo cliente, indicado por Maria',
      totalServices: 3,
      totalSpent: 450,
      lastService: '2024-01-10'
    }
  ])

  const [services, setServices] = useState<Service[]>([
    {
      id: '1',
      name: 'Corte Masculino',
      description: 'Corte de cabelo masculino tradicional',
      cost: 15,
      price: 35,
      duration: 30
    },
    {
      id: '2',
      name: 'Barba Completa',
      description: 'Aparar e modelar barba',
      cost: 8,
      price: 25,
      duration: 20
    },
    {
      id: '3',
      name: 'Combo Corte + Barba',
      description: 'Corte de cabelo + barba',
      cost: 20,
      price: 55,
      duration: 45
    }
  ])

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      clientId: '1',
      serviceId: '1',
      date: '2024-01-20',
      time: '09:00',
      status: 'confirmado',
      notes: 'Cliente pediu para não cortar muito'
    },
    {
      id: '2',
      clientId: '2',
      serviceId: '3',
      date: '2024-01-20',
      time: '14:30',
      status: 'agendado',
      notes: ''
    }
  ])

  const [quotes, setQuotes] = useState<Quote[]>([
    {
      id: '1',
      clientId: '1',
      services: ['1', '2'],
      total: 60,
      status: 'pendente',
      validUntil: '2024-01-30',
      notes: 'Orçamento para evento especial',
      createdAt: '2024-01-18'
    },
    {
      id: '2',
      clientId: '2',
      services: ['3'],
      total: 55,
      status: 'aprovado',
      validUntil: '2024-01-25',
      notes: 'Cliente aprovou por WhatsApp',
      createdAt: '2024-01-16'
    }
  ])

  const [receipts, setReceipts] = useState<Receipt[]>([
    {
      id: '1',
      clientId: '1',
      appointmentId: '1',
      amount: 35,
      date: '2024-01-15',
      services: ['Corte Masculino'],
      receiptNumber: 'REC-001'
    },
    {
      id: '2',
      clientId: '2',
      appointmentId: '2',
      amount: 55,
      date: '2024-01-12',
      services: ['Combo Corte + Barba'],
      receiptNumber: 'REC-002'
    }
  ])

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'entrada',
      description: 'Serviço - Maria Santos',
      amount: 35,
      date: '2024-01-15',
      category: 'Serviços',
      status: 'pago'
    },
    {
      id: '2',
      type: 'saida',
      description: 'Aluguel do salão',
      amount: 1200,
      date: '2024-01-01',
      category: 'Fixas',
      status: 'pago',
      costType: 'fixo'
    },
    {
      id: '3',
      type: 'saida',
      description: 'Produtos para cabelo',
      amount: 250,
      date: '2024-01-10',
      category: 'Materiais',
      status: 'pendente',
      costType: 'variavel'
    },
    {
      id: '4',
      type: 'saida',
      description: 'Conta de luz',
      amount: 180,
      date: '2024-01-05',
      category: 'Utilidades',
      status: 'pago',
      costType: 'fixo'
    },
    {
      id: '5',
      type: 'saida',
      description: 'Comissão funcionário',
      amount: 320,
      date: '2024-01-12',
      category: 'Pessoal',
      status: 'pago',
      costType: 'variavel'
    }
  ])

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'clientes', label: 'Clientes', icon: Users },
    { id: 'servicos', label: 'Serviços', icon: Briefcase },
    { id: 'orcamentos', label: 'Orçamentos', icon: FileText },
    { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
    { id: 'recibos', label: 'Recibos', icon: Receipt }
  ]

  // Funções para salvar dados
  const handleSaveAppointment = () => {
    if (!appointmentForm.clientId || !appointmentForm.serviceId || !appointmentForm.date || !appointmentForm.time) {
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    const newAppointment: Appointment = {
      id: (appointments.length + 1).toString(),
      clientId: appointmentForm.clientId,
      serviceId: appointmentForm.serviceId,
      date: appointmentForm.date,
      time: appointmentForm.time,
      status: 'agendado',
      notes: appointmentForm.notes
    }

    setAppointments([...appointments, newAppointment])
    setAppointmentForm({ clientId: '', serviceId: '', date: '', time: '', notes: '' })
    setNewAppointmentOpen(false)
    alert('Agendamento criado com sucesso!')
  }

  const handleSaveClient = () => {
    if (!clientForm.name || !clientForm.email || !clientForm.phone) {
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    const newClient: Client = {
      id: (clients.length + 1).toString(),
      name: clientForm.name,
      email: clientForm.email,
      phone: clientForm.phone,
      address: clientForm.address,
      notes: clientForm.notes,
      totalServices: 0,
      totalSpent: 0,
      lastService: ''
    }

    setClients([...clients, newClient])
    setClientForm({ name: '', email: '', phone: '', address: '', notes: '' })
    setNewClientOpen(false)
    alert('Cliente cadastrado com sucesso!')
  }

  const handleSaveService = () => {
    if (!serviceForm.name || !serviceForm.description || !serviceForm.cost || !serviceForm.price || !serviceForm.duration) {
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    const newService: Service = {
      id: (services.length + 1).toString(),
      name: serviceForm.name,
      description: serviceForm.description,
      cost: parseFloat(serviceForm.cost),
      price: parseFloat(serviceForm.price),
      duration: parseInt(serviceForm.duration)
    }

    setServices([...services, newService])
    setServiceForm({ name: '', description: '', cost: '', price: '', duration: '' })
    setNewServiceOpen(false)
    alert('Serviço cadastrado com sucesso!')
  }

  const handleSaveQuote = () => {
    if (!quoteForm.clientId || quoteForm.services.length === 0 || !quoteForm.validUntil) {
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    const total = quoteForm.services.reduce((sum, serviceId) => {
      const service = services.find(s => s.id === serviceId)
      return sum + (service?.price || 0)
    }, 0)

    const newQuote: Quote = {
      id: (quotes.length + 1).toString(),
      clientId: quoteForm.clientId,
      services: quoteForm.services,
      total,
      status: 'pendente',
      validUntil: quoteForm.validUntil,
      notes: quoteForm.notes,
      createdAt: new Date().toISOString().split('T')[0]
    }

    setQuotes([...quotes, newQuote])
    setQuoteForm({ clientId: '', services: [], validUntil: '', notes: '' })
    setNewQuoteOpen(false)
    alert('Orçamento criado com sucesso!')
  }

  const handleSaveReceipt = () => {
    if (!receiptForm.clientId || receiptForm.services.length === 0 || !receiptForm.amount) {
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    const newReceipt: Receipt = {
      id: (receipts.length + 1).toString(),
      clientId: receiptForm.clientId,
      appointmentId: receiptForm.appointmentId,
      amount: parseFloat(receiptForm.amount),
      date: new Date().toISOString().split('T')[0],
      services: receiptForm.services,
      receiptNumber: `REC-${String(receipts.length + 1).padStart(3, '0')}`
    }

    setReceipts([...receipts, newReceipt])
    setReceiptForm({ clientId: '', appointmentId: '', services: [], amount: '' })
    setNewReceiptOpen(false)
    alert('Recibo gerado com sucesso!')
  }

  const handleSaveTransaction = () => {
    if (!transactionForm.type || !transactionForm.description || !transactionForm.amount || !transactionForm.category || !transactionForm.date) {
      alert('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    const newTransaction: Transaction = {
      id: (transactions.length + 1).toString(),
      type: transactionForm.type as 'entrada' | 'saida',
      description: transactionForm.description,
      amount: parseFloat(transactionForm.amount),
      date: transactionForm.date,
      category: transactionForm.category,
      status: 'pago',
      costType: transactionForm.costType as 'fixo' | 'variavel' || undefined,
      clientId: transactionForm.clientId || undefined
    }

    setTransactions([...transactions, newTransaction])
    setTransactionForm({ type: '', description: '', amount: '', category: '', costType: '', clientId: '', date: '' })
    setNewTransactionOpen(false)
    alert('Transação salva com sucesso!')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pago':
      case 'confirmado':
      case 'concluido':
      case 'aprovado':
        return 'bg-emerald-500'
      case 'pendente':
      case 'agendado':
        return 'bg-amber-500'
      case 'atrasado':
      case 'cancelado':
      case 'rejeitado':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pago':
      case 'confirmado':
      case 'concluido':
      case 'aprovado':
        return CheckCircle
      case 'pendente':
      case 'agendado':
        return Clock
      case 'atrasado':
      case 'cancelado':
      case 'rejeitado':
        return XCircle
      default:
        return AlertCircle
    }
  }

  // Função para filtrar transações
  const getFilteredTransactions = () => {
    if (transactionFilter === 'todos') return transactions
    if (transactionFilter === 'entradas') return transactions.filter(t => t.type === 'entrada')
    if (transactionFilter === 'saidas') return transactions.filter(t => t.type === 'saida')
    if (transactionFilter === 'custos-fixos') return transactions.filter(t => t.type === 'saida' && t.costType === 'fixo')
    if (transactionFilter === 'custos-variaveis') return transactions.filter(t => t.type === 'saida' && t.costType === 'variavel')
    return transactions
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex items-center gap-4">
          <Select defaultValue="hoje">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hoje">Hoje</SelectItem>
              <SelectItem value="semana">Esta Semana</SelectItem>
              <SelectItem value="mes">Este Mês</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-red-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Agendamentos</CardTitle>
            <Calendar className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{appointments.length}</div>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +12% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ticket Médio</CardTitle>
            <DollarSign className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">R$ 42,50</div>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +8% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Novos Clientes</CardTitle>
            <Users className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{clients.length}</div>
            <p className="text-xs text-red-600 flex items-center gap-1">
              <TrendingDown className="h-3 w-3" />
              -3% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Receita Mensal</CardTitle>
            <BarChart3 className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">R$ 3.240</div>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +15% vs mês anterior
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Próximos Agendamentos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900">Próximos Agendamentos</CardTitle>
            <CardDescription>Agendamentos para hoje</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {appointments.map((appointment) => {
              const client = clients.find(c => c.id === appointment.clientId)
              const service = services.find(s => s.id === appointment.serviceId)
              const StatusIcon = getStatusIcon(appointment.status)
              
              return (
                <div key={appointment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(appointment.status)}`} />
                    <div>
                      <p className="font-medium text-gray-900">{client?.name}</p>
                      <p className="text-sm text-gray-600">{service?.name} - {appointment.time}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <StatusIcon className="h-3 w-3" />
                    {appointment.status}
                  </Badge>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900">Fluxo de Caixa</CardTitle>
            <CardDescription>Resumo financeiro do mês</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-800">Entradas</span>
              </div>
              <span className="font-bold text-emerald-600">R$ 3.240</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium text-red-800">Saídas</span>
              </div>
              <span className="font-bold text-red-600">R$ 1.450</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-900 rounded-lg">
              <span className="text-sm font-medium text-white">Saldo</span>
              <span className="font-bold text-white">R$ 1.790</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderAgenda = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Agenda</h1>
        <Dialog open={newAppointmentOpen} onOpenChange={setNewAppointmentOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <Plus className="h-4 w-4 mr-2" />
              Novo Agendamento
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Novo Agendamento</DialogTitle>
              <DialogDescription>
                Crie um novo agendamento para um cliente.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="client" className="text-right">
                  Cliente *
                </Label>
                <Select value={appointmentForm.clientId} onValueChange={(value) => setAppointmentForm({...appointmentForm, clientId: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(client => (
                      <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="service" className="text-right">
                  Serviço *
                </Label>
                <Select value={appointmentForm.serviceId} onValueChange={(value) => setAppointmentForm({...appointmentForm, serviceId: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map(service => (
                      <SelectItem key={service.id} value={service.id}>{service.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right">
                  Data *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={appointmentForm.date}
                  onChange={(e) => setAppointmentForm({...appointmentForm, date: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="time" className="text-right">
                  Horário *
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={appointmentForm.time}
                  onChange={(e) => setAppointmentForm({...appointmentForm, time: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notes" className="text-right">
                  Observações
                </Label>
                <Textarea
                  id="notes"
                  value={appointmentForm.notes}
                  onChange={(e) => setAppointmentForm({...appointmentForm, notes: e.target.value})}
                  placeholder="Observações sobre o agendamento"
                  className="col-span-3"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewAppointmentOpen(false)}>
                Cancelar
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleSaveAppointment}>
                Salvar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-gray-900">Janeiro 2024</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                <div key={day} className="p-2 text-center text-sm font-medium text-gray-600">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 6
                const isToday = day === 20
                const hasAppointment = day === 20 || day === 21
                
                return (
                  <div
                    key={i}
                    className={`
                      p-2 h-20 border rounded-lg cursor-pointer transition-colors
                      ${day < 1 || day > 31 ? 'bg-gray-50 text-gray-300' : 'bg-white hover:bg-gray-50'}
                      ${isToday ? 'bg-red-600 text-white hover:bg-red-700' : ''}
                      ${hasAppointment && !isToday ? 'bg-red-50 border-red-200' : ''}
                    `}
                  >
                    {day > 0 && day <= 31 && (
                      <>
                        <div className="text-sm font-medium">{day}</div>
                        {hasAppointment && (
                          <div className="mt-1">
                            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900">Hoje - 20/01</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {appointments.map((appointment) => {
              const client = clients.find(c => c.id === appointment.clientId)
              const service = services.find(s => s.id === appointment.serviceId)
              
              return (
                <div key={appointment.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-red-600">{appointment.time}</span>
                    <Badge variant="outline">{appointment.status}</Badge>
                  </div>
                  <p className="font-medium text-gray-900">{client?.name}</p>
                  <p className="text-sm text-gray-600">{service?.name}</p>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderClientes = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
        <Dialog open={newClientOpen} onOpenChange={setNewClientOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <Plus className="h-4 w-4 mr-2" />
              Novo Cliente
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Novo Cliente</DialogTitle>
              <DialogDescription>
                Cadastre um novo cliente no sistema.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Nome *
                </Label>
                <Input
                  id="name"
                  value={clientForm.name}
                  onChange={(e) => setClientForm({...clientForm, name: e.target.value})}
                  placeholder="Nome completo"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={clientForm.email}
                  onChange={(e) => setClientForm({...clientForm, email: e.target.value})}
                  placeholder="email@exemplo.com"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Telefone *
                </Label>
                <Input
                  id="phone"
                  value={clientForm.phone}
                  onChange={(e) => setClientForm({...clientForm, phone: e.target.value})}
                  placeholder="(11) 99999-9999"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">
                  Endereço
                </Label>
                <Input
                  id="address"
                  value={clientForm.address}
                  onChange={(e) => setClientForm({...clientForm, address: e.target.value})}
                  placeholder="Endereço completo"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notes" className="text-right">
                  Observações
                </Label>
                <Textarea
                  id="notes"
                  value={clientForm.notes}
                  onChange={(e) => setClientForm({...clientForm, notes: e.target.value})}
                  placeholder="Observações sobre o cliente"
                  className="col-span-3"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewClientOpen(false)}>
                Cancelar
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleSaveClient}>
                Salvar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input placeholder="Buscar clientes..." className="pl-10" />
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filtros
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client) => (
          <Card key={client.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={client.avatar} />
                  <AvatarFallback className="bg-red-600 text-white">
                    {client.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg text-gray-900">{client.name}</CardTitle>
                  <CardDescription>{client.email}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total de Serviços:</span>
                <span className="font-medium text-gray-900">{client.totalServices}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Gasto:</span>
                <span className="font-medium text-gray-900">R$ {client.totalSpent}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Último Serviço:</span>
                <span className="font-medium text-gray-900">{client.lastService ? new Date(client.lastService).toLocaleDateString() : 'Nunca'}</span>
              </div>
              {client.notes && (
                <div className="pt-2 border-t">
                  <p className="text-sm text-gray-600">{client.notes}</p>
                </div>
              )}
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  Ver Histórico
                </Button>
                <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700">
                  Agendar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderServicos = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Serviços</h1>
        <Dialog open={newServiceOpen} onOpenChange={setNewServiceOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <Plus className="h-4 w-4 mr-2" />
              Novo Serviço
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Novo Serviço</DialogTitle>
              <DialogDescription>
                Cadastre um novo serviço no sistema.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="serviceName" className="text-right">
                  Nome *
                </Label>
                <Input
                  id="serviceName"
                  value={serviceForm.name}
                  onChange={(e) => setServiceForm({...serviceForm, name: e.target.value})}
                  placeholder="Nome do serviço"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Descrição *
                </Label>
                <Textarea
                  id="description"
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                  placeholder="Descrição do serviço"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="cost" className="text-right">
                  Custo *
                </Label>
                <Input
                  id="cost"
                  type="number"
                  step="0.01"
                  value={serviceForm.cost}
                  onChange={(e) => setServiceForm({...serviceForm, cost: e.target.value})}
                  placeholder="0,00"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">
                  Preço *
                </Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={serviceForm.price}
                  onChange={(e) => setServiceForm({...serviceForm, price: e.target.value})}
                  placeholder="0,00"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="duration" className="text-right">
                  Duração *
                </Label>
                <Input
                  id="duration"
                  type="number"
                  value={serviceForm.duration}
                  onChange={(e) => setServiceForm({...serviceForm, duration: e.target.value})}
                  placeholder="Minutos"
                  className="col-span-3"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewServiceOpen(false)}>
                Cancelar
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleSaveService}>
                Salvar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-gray-900">{service.name}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Custo:</span>
                <span className="font-medium text-red-600">R$ {service.cost}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Preço:</span>
                <span className="font-bold text-gray-900">R$ {service.price}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Duração:</span>
                <span className="font-medium text-gray-900">{service.duration} min</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-sm text-gray-600">Margem:</span>
                <span className="font-bold text-emerald-600">
                  {Math.round(((service.price - service.cost) / service.price) * 100)}%
                </span>
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  Editar
                </Button>
                <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700">
                  Usar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderOrcamentos = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Orçamentos</h1>
        <Dialog open={newQuoteOpen} onOpenChange={setNewQuoteOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <Plus className="h-4 w-4 mr-2" />
              Novo Orçamento
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Novo Orçamento</DialogTitle>
              <DialogDescription>
                Crie um novo orçamento para um cliente.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="quoteClient" className="text-right">
                  Cliente *
                </Label>
                <Select value={quoteForm.clientId} onValueChange={(value) => setQuoteForm({...quoteForm, clientId: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(client => (
                      <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">
                  Serviços *
                </Label>
                <div className="col-span-3 space-y-2">
                  {services.map(service => (
                    <div key={service.id} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`service-${service.id}`}
                        checked={quoteForm.services.includes(service.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setQuoteForm({...quoteForm, services: [...quoteForm.services, service.id]})
                          } else {
                            setQuoteForm({...quoteForm, services: quoteForm.services.filter(s => s !== service.id)})
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                      <label htmlFor={`service-${service.id}`} className="text-sm">
                        {service.name} - R$ {service.price}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="validUntil" className="text-right">
                  Válido até *
                </Label>
                <Input
                  id="validUntil"
                  type="date"
                  value={quoteForm.validUntil}
                  onChange={(e) => setQuoteForm({...quoteForm, validUntil: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="quoteNotes" className="text-right">
                  Observações
                </Label>
                <Textarea
                  id="quoteNotes"
                  value={quoteForm.notes}
                  onChange={(e) => setQuoteForm({...quoteForm, notes: e.target.value})}
                  placeholder="Observações sobre o orçamento"
                  className="col-span-3"
                />
              </div>
              {quoteForm.services.length > 0 && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">Total:</Label>
                  <div className="col-span-3 text-lg font-bold text-gray-900">
                    R$ {quoteForm.services.reduce((sum, serviceId) => {
                      const service = services.find(s => s.id === serviceId)
                      return sum + (service?.price || 0)
                    }, 0)}
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewQuoteOpen(false)}>
                Cancelar
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleSaveQuote}>
                Salvar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input placeholder="Buscar orçamentos..." className="pl-10" />
        </div>
        <Select defaultValue="todos">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="pendente">Pendentes</SelectItem>
            <SelectItem value="aprovado">Aprovados</SelectItem>
            <SelectItem value="rejeitado">Rejeitados</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quotes.map((quote) => {
          const client = clients.find(c => c.id === quote.clientId)
          const StatusIcon = getStatusIcon(quote.status)
          const quoteServices = quote.services.map(serviceId => 
            services.find(s => s.id === serviceId)?.name
          ).filter(Boolean)
          
          return (
            <Card key={quote.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-gray-900">#{quote.id}</CardTitle>
                  <Badge variant="outline" className={`flex items-center gap-1 ${
                    quote.status === 'aprovado' ? 'text-emerald-600 border-emerald-200' :
                    quote.status === 'rejeitado' ? 'text-red-600 border-red-200' :
                    'text-amber-600 border-amber-200'
                  }`}>
                    <StatusIcon className="h-3 w-3" />
                    {quote.status}
                  </Badge>
                </div>
                <CardDescription>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="bg-red-600 text-white text-xs">
                        {client?.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {client?.name}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Serviços:</p>
                  <div className="space-y-1">
                    {quoteServices.map((serviceName, index) => (
                      <p key={index} className="text-sm font-medium text-gray-900">• {serviceName}</p>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t">
                  <span className="text-sm text-gray-600">Total:</span>
                  <span className="text-xl font-bold text-gray-900">R$ {quote.total}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Válido até:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(quote.validUntil).toLocaleDateString()}
                  </span>
                </div>
                
                {quote.notes && (
                  <div className="pt-2 border-t">
                    <p className="text-sm text-gray-600">{quote.notes}</p>
                  </div>
                )}
                
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    Ver
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Editar
                  </Button>
                  <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700">
                    <Send className="h-3 w-3 mr-1" />
                    Enviar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )

  const renderRecibos = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Recibos</h1>
        <Dialog open={newReceiptOpen} onOpenChange={setNewReceiptOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <Plus className="h-4 w-4 mr-2" />
              Gerar Recibo
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Gerar Recibo</DialogTitle>
              <DialogDescription>
                Gere um novo recibo para um cliente.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="receiptClient" className="text-right">
                  Cliente *
                </Label>
                <Select value={receiptForm.clientId} onValueChange={(value) => setReceiptForm({...receiptForm, clientId: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(client => (
                      <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="receiptAppointment" className="text-right">
                  Agendamento
                </Label>
                <Select value={receiptForm.appointmentId} onValueChange={(value) => setReceiptForm({...receiptForm, appointmentId: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione (opcional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {appointments.filter(apt => apt.clientId === receiptForm.clientId).map(appointment => {
                      const service = services.find(s => s.id === appointment.serviceId)
                      return (
                        <SelectItem key={appointment.id} value={appointment.id}>
                          {service?.name} - {appointment.date} {appointment.time}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">
                  Serviços *
                </Label>
                <div className="col-span-3 space-y-2">
                  {services.map(service => (
                    <div key={service.id} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`receipt-service-${service.id}`}
                        checked={receiptForm.services.includes(service.name)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setReceiptForm({...receiptForm, services: [...receiptForm.services, service.name]})
                          } else {
                            setReceiptForm({...receiptForm, services: receiptForm.services.filter(s => s !== service.name)})
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                      <label htmlFor={`receipt-service-${service.id}`} className="text-sm">
                        {service.name} - R$ {service.price}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="receiptAmount" className="text-right">
                  Valor Total *
                </Label>
                <Input
                  id="receiptAmount"
                  type="number"
                  step="0.01"
                  value={receiptForm.amount}
                  onChange={(e) => setReceiptForm({...receiptForm, amount: e.target.value})}
                  placeholder="0,00"
                  className="col-span-3"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewReceiptOpen(false)}>
                Cancelar
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleSaveReceipt}>
                Gerar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input placeholder="Buscar recibos..." className="pl-10" />
        </div>
        <Select defaultValue="todos">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="hoje">Hoje</SelectItem>
            <SelectItem value="semana">Esta Semana</SelectItem>
            <SelectItem value="mes">Este Mês</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {receipts.map((receipt) => {
          const client = clients.find(c => c.id === receipt.clientId)
          
          return (
            <Card key={receipt.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-gray-900">{receipt.receiptNumber}</CardTitle>
                  <Badge variant="outline" className="text-emerald-600 border-emerald-200">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Pago
                  </Badge>
                </div>
                <CardDescription>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="bg-red-600 text-white text-xs">
                        {client?.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {client?.name}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Serviços:</p>
                  <div className="space-y-1">
                    {receipt.services.map((serviceName, index) => (
                      <p key={index} className="text-sm font-medium text-gray-900">• {serviceName}</p>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t">
                  <span className="text-sm text-gray-600">Total:</span>
                  <span className="text-xl font-bold text-gray-900">R$ {receipt.amount}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Data:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(receipt.date).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    Ver
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Download className="h-3 w-3 mr-1" />
                    PDF
                  </Button>
                  <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700">
                    <Send className="h-3 w-3 mr-1" />
                    Enviar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )

  const renderFinanceiro = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Financeiro</h1>
        <Dialog open={newTransactionOpen} onOpenChange={setNewTransactionOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <Plus className="h-4 w-4 mr-2" />
              Nova Transação
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Nova Transação</DialogTitle>
              <DialogDescription>
                Adicione uma nova entrada ou saída financeira.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Tipo *
                </Label>
                <Select value={transactionForm.type} onValueChange={(value) => setTransactionForm({...transactionForm, type: value})}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="entrada">Entrada (Venda)</SelectItem>
                    <SelectItem value="saida">Saída (Despesa)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {transactionForm.type === 'entrada' && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="transactionClient" className="text-right">
                    Cliente
                  </Label>
                  <Select value={transactionForm.clientId} onValueChange={(value) => setTransactionForm({...transactionForm, clientId: value})}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Selecione o cliente (opcional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map(client => (
                        <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Descrição *
                </Label>
                <Input
                  id="description"
                  value={transactionForm.description}
                  onChange={(e) => setTransactionForm({...transactionForm, description: e.target.value})}
                  placeholder="Descrição da transação"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="amount" className="text-right">
                  Valor *
                </Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={transactionForm.amount}
                  onChange={(e) => setTransactionForm({...transactionForm, amount: e.target.value})}
                  placeholder="0,00"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">
                  Categoria *
                </Label>
                <Input
                  id="category"
                  value={transactionForm.category}
                  onChange={(e) => setTransactionForm({...transactionForm, category: e.target.value})}
                  placeholder="Ex: Materiais, Serviços"
                  className="col-span-3"
                />
              </div>
              {transactionForm.type === 'saida' && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="costType" className="text-right">
                    Tipo de Custo
                  </Label>
                  <Select value={transactionForm.costType} onValueChange={(value) => setTransactionForm({...transactionForm, costType: value})}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Selecione o tipo de custo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fixo">Custo Fixo</SelectItem>
                      <SelectItem value="variavel">Custo Variável</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right">
                  Data *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={transactionForm.date}
                  onChange={(e) => setTransactionForm({...transactionForm, date: e.target.value})}
                  className="col-span-3"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewTransactionOpen(false)}>
                Cancelar
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleSaveTransaction}>
                Salvar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="border-l-4 border-l-emerald-500">
          <CardHeader>
            <CardTitle className="text-emerald-600">Entradas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              R$ {transactions.filter(t => t.type === 'entrada').reduce((sum, t) => sum + t.amount, 0)}
            </div>
            <p className="text-sm text-gray-600">Este mês</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="text-red-600">Saídas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              R$ {transactions.filter(t => t.type === 'saida').reduce((sum, t) => sum + t.amount, 0)}
            </div>
            <p className="text-sm text-gray-600">Este mês</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-gray-900">
          <CardHeader>
            <CardTitle className="text-gray-900">Saldo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              R$ {transactions.filter(t => t.type === 'entrada').reduce((sum, t) => sum + t.amount, 0) - 
                   transactions.filter(t => t.type === 'saida').reduce((sum, t) => sum + t.amount, 0)}
            </div>
            <p className="text-sm text-gray-600">Atual</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-gray-900">Transações Recentes</CardTitle>
            <Select value={transactionFilter} onValueChange={setTransactionFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas as Transações</SelectItem>
                <SelectItem value="entradas">Apenas Entradas</SelectItem>
                <SelectItem value="saidas">Apenas Saídas</SelectItem>
                <SelectItem value="custos-fixos">Custos Fixos</SelectItem>
                <SelectItem value="custos-variaveis">Custos Variáveis</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {getFilteredTransactions().map((transaction) => {
              const StatusIcon = getStatusIcon(transaction.status)
              const client = transaction.clientId ? clients.find(c => c.id === transaction.clientId) : null
              
              return (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(transaction.status)}`} />
                    <div>
                      <p className="font-medium text-gray-900">{transaction.description}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>{transaction.category}</span>
                        <span>•</span>
                        <span>{new Date(transaction.date).toLocaleDateString()}</span>
                        {client && (
                          <>
                            <span>•</span>
                            <span>{client.name}</span>
                          </>
                        )}
                        {transaction.type === 'saida' && transaction.costType && (
                          <>
                            <span>•</span>
                            <Badge variant="outline" className={`text-xs ${
                              transaction.costType === 'fixo' 
                                ? 'text-blue-600 border-blue-200 bg-blue-50' 
                                : 'text-purple-600 border-purple-200 bg-purple-50'
                            }`}>
                              {transaction.costType === 'fixo' ? 'Custo Fixo' : 'Custo Variável'}
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${transaction.type === 'entrada' ? 'text-emerald-600' : 'text-red-600'}`}>
                      {transaction.type === 'entrada' ? '+' : '-'}R$ {transaction.amount}
                    </p>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <StatusIcon className="h-3 w-3" />
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return renderDashboard()
      case 'agenda':
        return renderAgenda()
      case 'clientes':
        return renderClientes()
      case 'servicos':
        return renderServicos()
      case 'orcamentos':
        return renderOrcamentos()
      case 'financeiro':
        return renderFinanceiro()
      case 'recibos':
        return renderRecibos()
      default:
        return renderDashboard()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/03e4ea57-b73e-4d4a-bb91-68b21024b5a1.png" 
              alt="Logo OVER" 
              className="h-8 w-auto" 
            />
          </div>

          {/* User menu */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-5 w-5" />
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-red-600 text-white">
                      {currentUser.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                    <p className="text-xs text-gray-600 capitalize">{currentUser.role}</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-600" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Perfil
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Configurações
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Menu de Navegação Horizontal */}
      <nav className="bg-white border-b border-gray-200 sticky top-[73px] z-30">
        <div className="px-4">
          {/* Menu desktop - horizontal */}
          <div className="hidden md:flex items-center gap-1 py-3">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${isActive 
                      ? 'bg-red-600 text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Menu mobile - dropdown */}
          <div className="md:hidden py-3">
            <Button
              variant="outline"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-full justify-between"
            >
              <div className="flex items-center gap-2">
                {(() => {
                  const activeItem = menuItems.find(item => item.id === activeSection)
                  const Icon = activeItem?.icon || BarChart3
                  return (
                    <>
                      <Icon className="h-4 w-4" />
                      {activeItem?.label || 'Dashboard'}
                    </>
                  )
                })()}
              </div>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`} />
            </Button>
            
            {mobileMenuOpen && (
              <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                {menuItems.map((item) => {
                  const Icon = item.icon
                  const isActive = activeSection === item.id
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveSection(item.id)
                        setMobileMenuOpen(false)
                      }}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                        ${isActive 
                          ? 'bg-red-600 text-white' 
                          : 'text-gray-700 hover:bg-gray-50'
                        }
                        ${item.id === menuItems[0].id ? 'rounded-t-lg' : ''}
                        ${item.id === menuItems[menuItems.length - 1].id ? 'rounded-b-lg' : ''}
                      `}
                    >
                      <Icon className="h-5 w-5" />
                      {item.label}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        {renderSection()}
      </main>
    </div>
  )
}