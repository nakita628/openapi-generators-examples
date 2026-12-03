import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeForecastExportJobRequestSchema,
  DescribeForecastExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeForecastExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDescribeForecastExportJob: t.procedure
    .input(DescribeForecastExportJobRequestSchema)
    .output(DescribeForecastExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
