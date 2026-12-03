import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePredictorBacktestExportJobRequestSchema,
  DescribePredictorBacktestExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribePredictorBacktestExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDescribePredictorBacktestExportJob: t.procedure
    .input(DescribePredictorBacktestExportJobRequestSchema)
    .output(DescribePredictorBacktestExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
