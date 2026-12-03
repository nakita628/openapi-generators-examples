import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SavepriceRequestSchema } from '../components'

const t = initTRPC.create()

export const priceSheetRouter = t.router({
  postPriceSheet: t.procedure
    .input(
      z.object({
        an: z.string().meta({ examples: ['{{accountName}}'] }),
        body: z.array(SavepriceRequestSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetAllPagePageSize: t.procedure
    .input(
      z.object({
        an: z.string().meta({ examples: ['{{accountName}}'] }),
        page: z.string(),
        pageSize: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceSheetContext: t.procedure
    .input(
      z.object({
        an: z.string().meta({ examples: ['{{accountName}}'] }),
        id: z.int32(),
        itemId: z.int32(),
        salesChannel: z.int32(),
        sellerId: z.string(),
        validFrom: z.string(),
        validTo: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetSkuId: t.procedure
    .input(z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }), skuId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePriceSheetSkuId: t.procedure
    .input(z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }), skuId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceSheetSkuIdTradePolicy: t.procedure
    .input(
      z.object({
        an: z.string().meta({ examples: ['{{accountName}}'] }),
        skuId: z.string(),
        tradePolicy: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
