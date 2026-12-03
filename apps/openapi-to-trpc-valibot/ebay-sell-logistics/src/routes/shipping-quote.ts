import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ShippingQuoteRequestSchema, ShippingQuoteSchema } from '../components'

const t = initTRPC.create()

export const shippingQuoteRouter = t.router({
  postShippingQuote: t.procedure
    .input(
      v.pipe(
        ShippingQuoteRequestSchema,
        v.description('The request object for <b>createShippingQuote</b>.'),
      ),
    )
    .output(ShippingQuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShippingQuoteShippingQuoteId: t.procedure
    .input(v.object({ shippingQuoteId: v.string() }))
    .output(ShippingQuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
