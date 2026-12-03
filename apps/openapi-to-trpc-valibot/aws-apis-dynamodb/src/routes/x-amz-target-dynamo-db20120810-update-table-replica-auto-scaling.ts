import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateTableReplicaAutoScalingInputSchema,
  UpdateTableReplicaAutoScalingOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScaling: t.procedure
    .input(UpdateTableReplicaAutoScalingInputSchema)
    .output(UpdateTableReplicaAutoScalingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
