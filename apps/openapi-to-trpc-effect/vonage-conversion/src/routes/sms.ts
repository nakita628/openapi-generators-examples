import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const smsRouter = t.router({
  postSms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'message-id': Schema.String,
          delivered: Schema.Literals([true, false, 0, 1]),
          timestamp: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
