import type { Category, Product, ProductsResponse } from '../types/product'

export async function getProducts(): Promise<Product[]> {
    const response = await fetch('https://dummyjson.com/products')

    if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`)
    }

    const data: ProductsResponse = await response.json()
    return data.products
}

export async function getProductById(id: string): Promise<Product | undefined> {
    if (!/^[1-9]\d*$/.test(id)) return undefined

    const response = await fetch(`https://dummyjson.com/products/${id}`)

    if (response.status === 404) return undefined

    if (!response.ok) {
        throw new Error(`Failed to fetch product: ${response.status} ${response.statusText}`)
    }

    return response.json()
}


export async function getProductCategories(): Promise<Category> {
    const response = await fetch('https://dummyjson.com/products/category-list')
    if (response.ok) {
        return response.json()
    }else {
        throw new Error(`Failed to fetch product categories: ${response.status} ${response.statusText}`)
    }
}