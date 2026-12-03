import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSecretRequestSchema, UpdateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerUpdateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerUpdateSecret: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSecretRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
