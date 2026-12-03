import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreSecretRequestSchema, RestoreSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerRestoreSecretRouter = t.router({
  postXAmzTargetSecretsmanagerRestoreSecret: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreSecretRequestSchema))
    .output(Schema.toStandardSchemaV1(RestoreSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
