export interface Product {
    id: number
    title: string
    title_tm: string
    title_ru: string
    price: number
    oldPrice: number | null
    image: string
    images?: string[]
    categoryId: number
    subcategoryId: number
    rating: number
    reviews: number
    brand: string
    inStock: boolean
    isNew: boolean
    isFeatured: boolean
    description?: string
    description_tm?: string
    description_ru?: string
    tags?: string[]
}

export interface Subcategory {
    id: number
    name: string
    name_tm: string
    name_ru: string
    slug: string
}

export interface Category {
    id: number
    name: string
    name_tm: string
    name_ru: string
    slug: string
    icon: string
    image?: string
    subcategories: Subcategory[]
}

export interface Banner {
    id: number
    title: string
    title_tm: string
    title_ru: string
    subtitle: string
    subtitle_tm: string
    subtitle_ru: string
    link: string
}

export interface User {
    id: number
    name: string
    email: string
    password: string
    avatar: string
}

export interface CartItem {
    id: number
    title: string
    price: number
    image: string
    quantity: number
}

export interface BreadcrumbItem {
    label: string
    href?: string
}