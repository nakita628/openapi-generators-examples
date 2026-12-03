import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeGlobalTableInputSchema, DescribeGlobalTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeGlobalTableRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeGlobalTable: t.procedure
    .input(DescribeGlobalTableInputSchema)
    .output(DescribeGlobalTableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
