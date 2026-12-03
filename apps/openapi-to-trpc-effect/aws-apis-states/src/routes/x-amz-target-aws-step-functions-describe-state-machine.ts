import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStateMachineInputSchema, DescribeStateMachineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeStateMachineRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeStateMachine: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStateMachineInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStateMachineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
