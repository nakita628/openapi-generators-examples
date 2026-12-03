import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeActivityInputSchema, DescribeActivityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeActivityRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeActivity: t.procedure
    .input(DescribeActivityInputSchema)
    .output(DescribeActivityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
