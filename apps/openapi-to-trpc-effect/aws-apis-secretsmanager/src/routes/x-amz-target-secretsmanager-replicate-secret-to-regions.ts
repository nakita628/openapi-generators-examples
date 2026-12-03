import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ReplicateSecretToRegionsRequestSchema,
  ReplicateSecretToRegionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerReplicateSecretToRegionsRouter = t.router({
  postXAmzTargetSecretsmanagerReplicateSecretToRegions: t.procedure
    .input(Schema.toStandardSchemaV1(ReplicateSecretToRegionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ReplicateSecretToRegionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
