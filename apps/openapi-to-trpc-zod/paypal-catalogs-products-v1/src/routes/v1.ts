import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page_size: z.int().min(1).max(20).default(10).exactOptional(),
        page: z.int().min(1).max(100000).default(1).exactOptional(),
        total_required: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ product_id: z.string() }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CatalogsProductsProductId: t.procedure
    .input(z.object({ product_id: z.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
