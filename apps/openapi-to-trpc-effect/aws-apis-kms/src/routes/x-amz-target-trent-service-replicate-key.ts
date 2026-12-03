import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReplicateKeyRequestSchema, ReplicateKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceReplicateKeyRouter = t.router({
  postXAmzTargetTrentServiceReplicateKey: t.procedure
    .input(Schema.toStandardSchemaV1(ReplicateKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(ReplicateKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
