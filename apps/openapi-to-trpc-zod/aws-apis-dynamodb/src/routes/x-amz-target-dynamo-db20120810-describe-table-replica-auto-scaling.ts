import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTableReplicaAutoScalingInputSchema,
  DescribeTableReplicaAutoScalingOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScaling: t.procedure
    .input(DescribeTableReplicaAutoScalingInputSchema)
    .output(DescribeTableReplicaAutoScalingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
