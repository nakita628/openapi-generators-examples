import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConditionalForwardersRequestSchema,
  DescribeConditionalForwardersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeConditionalForwardersRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeConditionalForwarders: t.procedure
    .input(DescribeConditionalForwardersRequestSchema)
    .output(DescribeConditionalForwardersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
