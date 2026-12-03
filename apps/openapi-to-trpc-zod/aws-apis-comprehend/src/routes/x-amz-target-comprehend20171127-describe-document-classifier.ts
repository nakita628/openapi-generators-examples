import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDocumentClassifierRequestSchema,
  DescribeDocumentClassifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDocumentClassifierRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDocumentClassifier: t.procedure
    .input(DescribeDocumentClassifierRequestSchema)
    .output(DescribeDocumentClassifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
