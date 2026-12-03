import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTimeToLiveInputSchema, DescribeTimeToLiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeTimeToLiveRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeTimeToLive: t.procedure
    .input(DescribeTimeToLiveInputSchema)
    .output(DescribeTimeToLiveOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
