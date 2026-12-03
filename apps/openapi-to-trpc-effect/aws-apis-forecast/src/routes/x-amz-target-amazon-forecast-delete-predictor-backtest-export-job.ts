import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePredictorBacktestExportJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeletePredictorBacktestExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDeletePredictorBacktestExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePredictorBacktestExportJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
