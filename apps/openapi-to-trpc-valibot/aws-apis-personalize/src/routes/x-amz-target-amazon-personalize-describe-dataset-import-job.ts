import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDatasetImportJobRequestSchema,
  DescribeDatasetImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeDatasetImportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeDatasetImportJob: t.procedure
    .input(DescribeDatasetImportJobRequestSchema)
    .output(DescribeDatasetImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
