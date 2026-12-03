import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConfigurationAggregatorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConfigurationAggregator: t.procedure
    .input(DeleteConfigurationAggregatorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
