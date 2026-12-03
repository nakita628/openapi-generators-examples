import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDistributionRequestSchema, DeleteDistributionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDistributionRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDistribution: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDistributionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDistributionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
