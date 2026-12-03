import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateWhatIfAnalysisRequestSchema,
  CreateWhatIfAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateWhatIfAnalysisRouter = t.router({
  postXAmzTargetAmazonForecastCreateWhatIfAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWhatIfAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWhatIfAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
