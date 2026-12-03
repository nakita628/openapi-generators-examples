import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSolutionMetricsRequestSchema, GetSolutionMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeGetSolutionMetricsRouter = t.router({
  postXAmzTargetAmazonPersonalizeGetSolutionMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(GetSolutionMetricsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSolutionMetricsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
