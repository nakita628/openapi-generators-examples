import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const stripeRouter = t.router({
  postStripeWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
