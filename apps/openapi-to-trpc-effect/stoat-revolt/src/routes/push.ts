import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebPushSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const pushRouter = t.router({
  postPushSubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(WebPushSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPushUnsubscribe: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
