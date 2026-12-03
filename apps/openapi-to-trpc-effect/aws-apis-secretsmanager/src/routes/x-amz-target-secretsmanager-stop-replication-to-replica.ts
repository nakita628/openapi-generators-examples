import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopReplicationToReplicaRequestSchema,
  StopReplicationToReplicaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerStopReplicationToReplicaRouter = t.router({
  postXAmzTargetSecretsmanagerStopReplicationToReplica: t.procedure
    .input(Schema.toStandardSchemaV1(StopReplicationToReplicaRequestSchema))
    .output(Schema.toStandardSchemaV1(StopReplicationToReplicaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
