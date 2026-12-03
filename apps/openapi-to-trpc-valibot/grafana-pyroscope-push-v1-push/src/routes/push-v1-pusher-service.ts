import { initTRPC, TRPCError } from '@trpc/server'
import { PushV1PushRequestSchema, PushV1PushResponseSchema } from '../components'

const t = initTRPC.create()

export const pushV1PusherServiceRouter = t.router({
  postPushV1PusherServicePush: t.procedure
    .input(PushV1PushRequestSchema)
    .output(PushV1PushResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
