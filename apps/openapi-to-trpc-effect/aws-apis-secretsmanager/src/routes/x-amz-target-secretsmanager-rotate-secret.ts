import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RotateSecretRequestSchema, RotateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerRotateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerRotateSecret: t.procedure
    .input(Schema.toStandardSchemaV1(RotateSecretRequestSchema))
    .output(Schema.toStandardSchemaV1(RotateSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
