import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSecretRequestSchema, CreateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerCreateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerCreateSecret: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSecretRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
