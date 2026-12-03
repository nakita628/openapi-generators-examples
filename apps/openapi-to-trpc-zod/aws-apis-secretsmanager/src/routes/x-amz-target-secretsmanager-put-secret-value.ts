import { initTRPC, TRPCError } from '@trpc/server'
import { PutSecretValueRequestSchema, PutSecretValueResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerPutSecretValueRouter = t.router({
  postXAmzTargetSecretsmanagerPutSecretValue: t.procedure
    .input(PutSecretValueRequestSchema)
    .output(PutSecretValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
