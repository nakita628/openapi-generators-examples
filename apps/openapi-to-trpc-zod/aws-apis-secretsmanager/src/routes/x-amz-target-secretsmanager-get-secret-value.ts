import { initTRPC, TRPCError } from '@trpc/server'
import { GetSecretValueRequestSchema, GetSecretValueResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerGetSecretValueRouter = t.router({
  postXAmzTargetSecretsmanagerGetSecretValue: t.procedure
    .input(GetSecretValueRequestSchema)
    .output(GetSecretValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
