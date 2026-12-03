import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDocumentClassificationJobRequestSchema,
  DescribeDocumentClassificationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDocumentClassificationJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDocumentClassificationJob: t.procedure
    .input(DescribeDocumentClassificationJobRequestSchema)
    .output(DescribeDocumentClassificationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
