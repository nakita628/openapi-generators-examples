import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeClusterInputSchema, DescribeClusterOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeClusterRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeCluster: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeClusterInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeClusterOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
