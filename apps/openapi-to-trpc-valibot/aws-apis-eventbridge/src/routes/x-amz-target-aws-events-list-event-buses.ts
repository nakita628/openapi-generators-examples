import { initTRPC, TRPCError } from '@trpc/server'
import { ListEventBusesRequestSchema, ListEventBusesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListEventBusesRouter = t.router({
  postXAmzTargetAWSEventsListEventBuses: t.procedure
    .input(ListEventBusesRequestSchema)
    .output(ListEventBusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
