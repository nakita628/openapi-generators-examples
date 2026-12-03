import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDatasetExportJobRequestSchema,
  DescribeDatasetExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeDatasetExportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeDatasetExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDatasetExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDatasetExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
