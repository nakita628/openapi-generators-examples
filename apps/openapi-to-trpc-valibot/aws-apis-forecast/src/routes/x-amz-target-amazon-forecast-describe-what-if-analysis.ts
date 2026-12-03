import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWhatIfAnalysisRequestSchema,
  DescribeWhatIfAnalysisResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeWhatIfAnalysisRouter = t.router({
  postXAmzTargetAmazonForecastDescribeWhatIfAnalysis: t.procedure
    .input(DescribeWhatIfAnalysisRequestSchema)
    .output(DescribeWhatIfAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
