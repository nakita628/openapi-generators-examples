import { initTRPC, TRPCError } from '@trpc/server'
import { ListConnectionsRequestSchema, ListConnectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListConnectionsRouter = t.router({
  postXAmzTargetAWSEventsListConnections: t.procedure
    .input(ListConnectionsRequestSchema)
    .output(ListConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
