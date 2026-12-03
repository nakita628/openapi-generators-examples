import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStateMachineInputSchema, DescribeStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeStateMachine: t.procedure
    .input(DescribeStateMachineInputSchema)
    .output(DescribeStateMachineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
