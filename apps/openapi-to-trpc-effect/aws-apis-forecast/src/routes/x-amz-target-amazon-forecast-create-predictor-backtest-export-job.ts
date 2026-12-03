import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePredictorBacktestExportJobRequestSchema,
  CreatePredictorBacktestExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreatePredictorBacktestExportJobRouter = t.router({
  postXAmzTargetAmazonForecastCreatePredictorBacktestExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePredictorBacktestExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePredictorBacktestExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
