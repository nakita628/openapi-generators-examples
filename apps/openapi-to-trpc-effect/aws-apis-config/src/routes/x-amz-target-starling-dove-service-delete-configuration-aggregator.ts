import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConfigurationAggregatorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConfigurationAggregator: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConfigurationAggregatorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
