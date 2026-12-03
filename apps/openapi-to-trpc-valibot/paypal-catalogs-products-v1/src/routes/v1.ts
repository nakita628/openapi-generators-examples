import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PatchRequestSchema,
  ProductCollectionSchema,
  ProductRequestPOSTSchema,
  ProductSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CatalogsProducts: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 10),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100000)), 1),
        total_required: v.optional(v.boolean(), false),
      }),
    )
    .output(ProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CatalogsProducts: t.procedure
    .input(ProductRequestPOSTSchema)
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CatalogsProductsProductId: t.procedure
    .input(v.object({ product_id: v.string() }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CatalogsProductsProductId: t.procedure
    .input(v.object({ product_id: v.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
