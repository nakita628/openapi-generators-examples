import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopReplicationToReplicaRequestSchema,
  StopReplicationToReplicaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerStopReplicationToReplicaRouter = t.router({
  postXAmzTargetSecretsmanagerStopReplicationToReplica: t.procedure
    .input(StopReplicationToReplicaRequestSchema)
    .output(StopReplicationToReplicaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
