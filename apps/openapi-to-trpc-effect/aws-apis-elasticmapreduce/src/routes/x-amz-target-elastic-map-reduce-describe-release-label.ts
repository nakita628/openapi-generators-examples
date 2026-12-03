import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeReleaseLabelInputSchema, DescribeReleaseLabelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeReleaseLabelRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeReleaseLabel: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeReleaseLabelInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeReleaseLabelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
