import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeMapRunInputSchema, DescribeMapRunOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeMapRunRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeMapRun: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMapRunInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeMapRunOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
