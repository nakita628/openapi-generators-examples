import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeExplainabilityExportRequestSchema,
  DescribeExplainabilityExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeExplainabilityExportRouter = t.router({
  postXAmzTargetAmazonForecastDescribeExplainabilityExport: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExplainabilityExportRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExplainabilityExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
