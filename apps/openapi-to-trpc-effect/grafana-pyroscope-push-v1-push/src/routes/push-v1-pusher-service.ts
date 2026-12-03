import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PushV1PushRequestSchema, PushV1PushResponseSchema } from '../components'

const t = initTRPC.create()

export const pushV1PusherServiceRouter = t.router({
  postPushV1PusherServicePush: t.procedure
    .input(Schema.toStandardSchemaV1(PushV1PushRequestSchema))
    .output(Schema.toStandardSchemaV1(PushV1PushResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
