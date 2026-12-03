import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetAggregateResourceConfigRequestSchema,
  BatchGetAggregateResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfig: t.procedure
    .input(BatchGetAggregateResourceConfigRequestSchema)
    .output(BatchGetAggregateResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
