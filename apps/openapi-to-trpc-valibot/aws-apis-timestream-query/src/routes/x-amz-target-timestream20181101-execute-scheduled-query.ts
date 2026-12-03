import { initTRPC, TRPCError } from '@trpc/server'
import { ExecuteScheduledQueryRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ExecuteScheduledQueryRouter = t.router({
  postXAmzTargetTimestream20181101ExecuteScheduledQuery: t.procedure
    .input(ExecuteScheduledQueryRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
