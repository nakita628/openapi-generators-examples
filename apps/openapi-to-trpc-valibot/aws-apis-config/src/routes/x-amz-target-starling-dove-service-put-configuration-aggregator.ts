import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutConfigurationAggregatorRequestSchema,
  PutConfigurationAggregatorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConfigurationAggregatorRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConfigurationAggregator: t.procedure
    .input(PutConfigurationAggregatorRequestSchema)
    .output(PutConfigurationAggregatorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
