import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutSecretValueRequestSchema, PutSecretValueResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerPutSecretValueRouter = t.router({
  postXAmzTargetSecretsmanagerPutSecretValue: t.procedure
    .input(Schema.toStandardSchemaV1(PutSecretValueRequestSchema))
    .output(Schema.toStandardSchemaV1(PutSecretValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
