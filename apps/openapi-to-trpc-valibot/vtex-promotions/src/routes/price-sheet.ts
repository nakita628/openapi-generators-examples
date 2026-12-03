import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SavepriceRequestSchema } from '../components'

const t = initTRPC.create()

export const priceSheetRouter = t.router({
  postPriceSheet: t.procedure
    .input(
      v.object({
        an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })),
        body: v.pipe(v.array(SavepriceRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetAllPagePageSize: t.procedure
    .input(
      v.object({
        an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })),
        page: v.string(),
        pageSize: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceSheetContext: t.procedure
    .input(
      v.object({
        an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })),
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        itemId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        salesChannel: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        sellerId: v.string(),
        validFrom: v.string(),
        validTo: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetSkuId: t.procedure
    .input(
      v.object({
        an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })),
        skuId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePriceSheetSkuId: t.procedure
    .input(
      v.object({
        an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })),
        skuId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetSkuIdTradePolicy: t.procedure
    .input(
      v.object({
        an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })),
        skuId: v.string(),
        tradePolicy: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
