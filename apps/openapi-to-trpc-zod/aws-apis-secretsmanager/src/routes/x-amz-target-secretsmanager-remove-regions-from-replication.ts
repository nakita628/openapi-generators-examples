import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveRegionsFromReplicationRequestSchema,
  RemoveRegionsFromReplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerRemoveRegionsFromReplicationRouter = t.router({
  postXAmzTargetSecretsmanagerRemoveRegionsFromReplication: t.procedure
    .input(RemoveRegionsFromReplicationRequestSchema)
    .output(RemoveRegionsFromReplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
