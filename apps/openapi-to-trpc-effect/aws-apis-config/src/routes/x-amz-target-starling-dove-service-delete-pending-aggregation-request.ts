import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePendingAggregationRequestRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeletePendingAggregationRequestRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeletePendingAggregationRequest: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePendingAggregationRequestRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
