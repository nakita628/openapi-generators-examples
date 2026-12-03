import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CurrencySchema, ProductListSchema, ProductSchema, VatSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
      }),
    )
    .output(ProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(ProductSchema)
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProductsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comment: v.optional(v.string()),
        currency: CurrencySchema,
        general_ledger_number: v.optional(v.string()),
        general_ledger_taxcode: v.optional(v.string()),
        name: v.string(),
        net_unit_price: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        unit: v.string(),
        vat: VatSchema,
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
