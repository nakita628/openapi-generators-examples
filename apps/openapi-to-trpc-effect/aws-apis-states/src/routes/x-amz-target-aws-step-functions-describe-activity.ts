import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeActivityInputSchema, DescribeActivityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeActivityRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeActivity: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeActivityInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeActivityOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
