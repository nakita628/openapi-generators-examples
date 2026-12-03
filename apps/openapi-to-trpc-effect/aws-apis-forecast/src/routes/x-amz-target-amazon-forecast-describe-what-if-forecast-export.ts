import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWhatIfForecastExportRequestSchema,
  DescribeWhatIfForecastExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeWhatIfForecastExportRouter = t.router({
  postXAmzTargetAmazonForecastDescribeWhatIfForecastExport: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWhatIfForecastExportRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWhatIfForecastExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
