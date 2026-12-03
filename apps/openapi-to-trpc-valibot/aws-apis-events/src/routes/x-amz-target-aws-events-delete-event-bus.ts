import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEventBusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteEventBusRouter = t.router({
  postXAmzTargetAWSEventsDeleteEventBus: t.procedure
    .input(DeleteEventBusRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
