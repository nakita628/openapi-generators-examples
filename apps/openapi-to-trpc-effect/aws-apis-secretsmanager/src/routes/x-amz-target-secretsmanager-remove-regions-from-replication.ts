import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveRegionsFromReplicationRequestSchema,
  RemoveRegionsFromReplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerRemoveRegionsFromReplicationRouter = t.router({
  postXAmzTargetSecretsmanagerRemoveRegionsFromReplication: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveRegionsFromReplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveRegionsFromReplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
