import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ShippingQuoteRequestSchema, ShippingQuoteSchema } from '../components'

const t = initTRPC.create()

export const shippingQuoteRouter = t.router({
  postShippingQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ShippingQuoteRequestSchema.annotate({
          description: 'The request object for <b>createShippingQuote</b>.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingQuoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShippingQuoteShippingQuoteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shippingQuoteId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShippingQuoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
