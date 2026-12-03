import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSecretRequestSchema, CreateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerCreateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerCreateSecret: t.procedure
    .input(CreateSecretRequestSchema)
    .output(CreateSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
