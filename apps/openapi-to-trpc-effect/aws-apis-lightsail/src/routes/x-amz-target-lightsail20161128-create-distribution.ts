import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDistributionRequestSchema, CreateDistributionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDistributionRouter = t.router({
  postXAmzTargetLightsail20161128CreateDistribution: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDistributionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDistributionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
