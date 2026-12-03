import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAnomaliesRequestSchema, GetAnomaliesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetAnomaliesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetAnomalies: t.procedure
    .input(Schema.toStandardSchemaV1(GetAnomaliesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAnomaliesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
