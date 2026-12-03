import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeStateMachineAliasInputSchema,
  DescribeStateMachineAliasOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeStateMachineAliasRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeStateMachineAlias: t.procedure
    .input(DescribeStateMachineAliasInputSchema)
    .output(DescribeStateMachineAliasOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
