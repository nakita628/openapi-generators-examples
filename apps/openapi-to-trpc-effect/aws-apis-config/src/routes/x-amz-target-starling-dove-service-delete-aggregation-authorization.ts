import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAggregationAuthorizationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteAggregationAuthorization: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAggregationAuthorizationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
