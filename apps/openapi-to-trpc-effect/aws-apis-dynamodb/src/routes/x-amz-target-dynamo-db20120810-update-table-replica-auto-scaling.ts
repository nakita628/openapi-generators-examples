import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateTableReplicaAutoScalingInputSchema,
  UpdateTableReplicaAutoScalingOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScaling: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTableReplicaAutoScalingInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateTableReplicaAutoScalingOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
