import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeMapRunInputSchema, DescribeMapRunOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeMapRunRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeMapRun: t.procedure
    .input(DescribeMapRunInputSchema)
    .output(DescribeMapRunOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
