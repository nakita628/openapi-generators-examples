import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisputeSummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentDisputeSummaryRouter = t.router({
  getPaymentDisputeSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.optionalKey(Schema.String),
          buyer_username: Schema.optionalKey(Schema.String),
          open_date_from: Schema.optionalKey(Schema.String),
          open_date_to: Schema.optionalKey(Schema.String),
          payment_dispute_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisputeSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
