import { initTRPC, TRPCError } from '@trpc/server'
import { SubscribeToEventRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceSubscribeToEventRouter = t.router({
  postXAmzTargetInspectorServiceSubscribeToEvent: t.procedure
    .input(SubscribeToEventRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
