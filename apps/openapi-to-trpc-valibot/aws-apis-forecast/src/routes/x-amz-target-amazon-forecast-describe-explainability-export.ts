import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeExplainabilityExportRequestSchema,
  DescribeExplainabilityExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeExplainabilityExportRouter = t.router({
  postXAmzTargetAmazonForecastDescribeExplainabilityExport: t.procedure
    .input(DescribeExplainabilityExportRequestSchema)
    .output(DescribeExplainabilityExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
