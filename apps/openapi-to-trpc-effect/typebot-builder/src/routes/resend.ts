import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const resendRouter = t.router({
  postResendWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
