import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWhatIfAnalysisRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteWhatIfAnalysisRouter = t.router({
  postXAmzTargetAmazonForecastDeleteWhatIfAnalysis: t.procedure
    .input(DeleteWhatIfAnalysisRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
