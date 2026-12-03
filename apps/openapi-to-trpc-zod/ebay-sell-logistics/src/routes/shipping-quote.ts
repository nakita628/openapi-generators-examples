import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShippingQuoteRequestSchema, ShippingQuoteSchema } from '../components'

const t = initTRPC.create()

export const shippingQuoteRouter = t.router({
  postShippingQuote: t.procedure
    .input(
      ShippingQuoteRequestSchema.meta({
        description: 'The request object for <b>createShippingQuote</b>.',
      }),
    )
    .output(ShippingQuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShippingQuoteShippingQuoteId: t.procedure
    .input(z.object({ shippingQuoteId: z.string() }))
    .output(ShippingQuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
