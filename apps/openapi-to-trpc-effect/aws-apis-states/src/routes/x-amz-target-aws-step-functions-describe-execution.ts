import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExecutionInputSchema, DescribeExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
