import 'server-only'
import { foods } from '../(public)/product/foods'

export type Product = (typeof foods)[number]

export function getProductById( id : string) {
    return foods.find((food)=>String(food.id)===id)
}
