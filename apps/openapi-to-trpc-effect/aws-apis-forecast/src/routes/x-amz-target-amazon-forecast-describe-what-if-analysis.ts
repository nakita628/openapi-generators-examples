import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWhatIfAnalysisRequestSchema,
  DescribeWhatIfAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeWhatIfAnalysisRouter = t.router({
  postXAmzTargetAmazonForecastDescribeWhatIfAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWhatIfAnalysisRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWhatIfAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
