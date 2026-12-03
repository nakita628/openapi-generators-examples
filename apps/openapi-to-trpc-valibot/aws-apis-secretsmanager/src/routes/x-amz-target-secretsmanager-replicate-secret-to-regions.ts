import { initTRPC, TRPCError } from '@trpc/server'
import {
  ReplicateSecretToRegionsRequestSchema,
  ReplicateSecretToRegionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerReplicateSecretToRegionsRouter = t.router({
  postXAmzTargetSecretsmanagerReplicateSecretToRegions: t.procedure
    .input(ReplicateSecretToRegionsRequestSchema)
    .output(ReplicateSecretToRegionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
