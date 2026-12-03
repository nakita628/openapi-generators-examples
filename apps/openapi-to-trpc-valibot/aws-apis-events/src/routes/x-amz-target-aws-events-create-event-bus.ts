import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEventBusRequestSchema, CreateEventBusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateEventBusRouter = t.router({
  postXAmzTargetAWSEventsCreateEventBus: t.procedure
    .input(CreateEventBusRequestSchema)
    .output(CreateEventBusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
