import { initTRPC, TRPCError } from '@trpc/server'
import { ListEventSourcesRequestSchema, ListEventSourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListEventSourcesRouter = t.router({
  postXAmzTargetAWSEventsListEventSources: t.procedure
    .input(ListEventSourcesRequestSchema)
    .output(ListEventSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
