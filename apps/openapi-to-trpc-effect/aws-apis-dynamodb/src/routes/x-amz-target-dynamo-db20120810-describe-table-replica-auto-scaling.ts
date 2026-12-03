import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTableReplicaAutoScalingInputSchema,
  DescribeTableReplicaAutoScalingOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScaling: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTableReplicaAutoScalingInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeTableReplicaAutoScalingOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
