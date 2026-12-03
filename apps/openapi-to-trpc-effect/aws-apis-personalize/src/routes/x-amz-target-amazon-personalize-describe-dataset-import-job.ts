import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDatasetImportJobRequestSchema,
  DescribeDatasetImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeDatasetImportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeDatasetImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDatasetImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDatasetImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
