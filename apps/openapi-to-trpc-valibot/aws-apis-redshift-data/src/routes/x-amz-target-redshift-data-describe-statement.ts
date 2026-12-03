import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStatementRequestSchema, DescribeStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataDescribeStatementRouter = t.router({
  postXAmzTargetRedshiftDataDescribeStatement: t.procedure
    .input(DescribeStatementRequestSchema)
    .output(DescribeStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
