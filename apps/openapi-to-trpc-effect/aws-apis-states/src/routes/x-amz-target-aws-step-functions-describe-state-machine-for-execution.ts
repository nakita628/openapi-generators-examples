import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeStateMachineForExecutionInputSchema,
  DescribeStateMachineForExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStateMachineForExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStateMachineForExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
