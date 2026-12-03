import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWhatIfForecastExportRequestSchema,
  DescribeWhatIfForecastExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeWhatIfForecastExportRouter = t.router({
  postXAmzTargetAmazonForecastDescribeWhatIfForecastExport: t.procedure
    .input(DescribeWhatIfForecastExportRequestSchema)
    .output(DescribeWhatIfForecastExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
