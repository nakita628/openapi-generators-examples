import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateWhatIfForecastExportRequestSchema,
  CreateWhatIfForecastExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateWhatIfForecastExportRouter = t.router({
  postXAmzTargetAmazonForecastCreateWhatIfForecastExport: t.procedure
    .input(CreateWhatIfForecastExportRequestSchema)
    .output(CreateWhatIfForecastExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
