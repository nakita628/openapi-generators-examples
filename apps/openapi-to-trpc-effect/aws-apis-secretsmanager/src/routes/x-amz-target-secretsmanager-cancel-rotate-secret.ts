import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelRotateSecretRequestSchema, CancelRotateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerCancelRotateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerCancelRotateSecret: t.procedure
    .input(Schema.toStandardSchemaV1(CancelRotateSecretRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelRotateSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
