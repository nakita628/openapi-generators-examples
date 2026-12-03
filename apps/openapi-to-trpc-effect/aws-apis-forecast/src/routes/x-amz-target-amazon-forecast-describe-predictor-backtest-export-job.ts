import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePredictorBacktestExportJobRequestSchema,
  DescribePredictorBacktestExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribePredictorBacktestExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDescribePredictorBacktestExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePredictorBacktestExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePredictorBacktestExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
