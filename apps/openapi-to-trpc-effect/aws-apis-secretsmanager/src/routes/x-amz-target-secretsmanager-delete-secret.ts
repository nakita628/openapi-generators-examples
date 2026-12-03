import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSecretRequestSchema, DeleteSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerDeleteSecretRouter = t.router({
  postXAmzTargetSecretsmanagerDeleteSecret: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSecretRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
