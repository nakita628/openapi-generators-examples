import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePredictorBacktestExportJobRequestSchema,
  CreatePredictorBacktestExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreatePredictorBacktestExportJobRouter = t.router({
  postXAmzTargetAmazonForecastCreatePredictorBacktestExportJob: t.procedure
    .input(CreatePredictorBacktestExportJobRequestSchema)
    .output(CreatePredictorBacktestExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
