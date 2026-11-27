export type Category = 'Electronics' | 'Home' | 'Outdoors' | 'Books'

export interface Product {
  id: number
  name: string
  category: Category
  price: number
  stock: number
  rating: number
  description: string
}

export interface Task {
  id: number
  title: string
  done: boolean
}

export interface Stat {
  label: string
  value: string
  change: number
}

export type Theme = 'light' | 'dark'
