import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeJobFlowsInputSchema, DescribeJobFlowsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeJobFlowsRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeJobFlows: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeJobFlowsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeJobFlowsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
