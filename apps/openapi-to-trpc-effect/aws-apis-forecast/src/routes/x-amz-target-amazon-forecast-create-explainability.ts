import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateExplainabilityRequestSchema,
  CreateExplainabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateExplainabilityRouter = t.router({
  postXAmzTargetAmazonForecastCreateExplainability: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExplainabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateExplainabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
