import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStepInputSchema, DescribeStepOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeStepRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeStep: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStepInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStepOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
