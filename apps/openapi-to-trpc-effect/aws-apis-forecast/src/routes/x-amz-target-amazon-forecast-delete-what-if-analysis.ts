import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWhatIfAnalysisRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteWhatIfAnalysisRouter = t.router({
  postXAmzTargetAmazonForecastDeleteWhatIfAnalysis: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWhatIfAnalysisRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
