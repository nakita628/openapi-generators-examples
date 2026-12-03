import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePaymentRequestSchema } from '../components'

const t = initTRPC.create()

export const paymentRouter = t.router({
  postPaymentAddrequest: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePaymentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentStateRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
