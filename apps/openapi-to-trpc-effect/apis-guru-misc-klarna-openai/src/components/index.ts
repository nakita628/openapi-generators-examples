import { Schema } from 'effect'

export const ProductSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ProductSchema = Schema.Schema.Type<typeof ProductSchema>

export const ProductResponseSchema = Schema.Struct({
  products: Schema.optionalKey(Schema.Array(ProductSchema)),
})

export type ProductResponseSchema = Schema.Schema.Type<typeof ProductResponseSchema>
