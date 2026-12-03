import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWhatIfForecastExportRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteWhatIfForecastExportRouter = t.router({
  postXAmzTargetAmazonForecastDeleteWhatIfForecastExport: t.procedure
    .input(DeleteWhatIfForecastExportRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
