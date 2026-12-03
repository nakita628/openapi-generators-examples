import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDistributionRequestSchema, UpdateDistributionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateDistributionRouter = t.router({
  postXAmzTargetLightsail20161128UpdateDistribution: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDistributionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDistributionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
