import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDimensionValuesRequestSchema, GetDimensionValuesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetDimensionValuesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetDimensionValues: t.procedure
    .input(Schema.toStandardSchemaV1(GetDimensionValuesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDimensionValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
