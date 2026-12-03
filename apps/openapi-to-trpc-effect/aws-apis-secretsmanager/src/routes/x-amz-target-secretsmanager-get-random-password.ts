import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRandomPasswordRequestSchema, GetRandomPasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerGetRandomPasswordRouter = t.router({
  postXAmzTargetSecretsmanagerGetRandomPassword: t.procedure
    .input(Schema.toStandardSchemaV1(GetRandomPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRandomPasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
