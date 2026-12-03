import * as z from 'zod'

export const ProductSchema = z.object({
  attributes: z.array(z.string()).exactOptional(),
  name: z.string().exactOptional(),
  price: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type ProductSchema = z.infer<typeof ProductSchema>

export const ProductResponseSchema = z.object({ products: z.array(ProductSchema).exactOptional() })

export type ProductResponseSchema = z.infer<typeof ProductResponseSchema>
