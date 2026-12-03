import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSecretValueRequestSchema, GetSecretValueResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerGetSecretValueRouter = t.router({
  postXAmzTargetSecretsmanagerGetSecretValue: t.procedure
    .input(Schema.toStandardSchemaV1(GetSecretValueRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSecretValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
