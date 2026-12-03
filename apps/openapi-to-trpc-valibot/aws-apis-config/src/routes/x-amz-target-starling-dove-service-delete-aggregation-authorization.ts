import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAggregationAuthorizationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteAggregationAuthorization: t.procedure
    .input(DeleteAggregationAuthorizationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
