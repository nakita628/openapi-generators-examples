import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePendingAggregationRequestRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeletePendingAggregationRequestRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeletePendingAggregationRequest: t.procedure
    .input(DeletePendingAggregationRequestRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
