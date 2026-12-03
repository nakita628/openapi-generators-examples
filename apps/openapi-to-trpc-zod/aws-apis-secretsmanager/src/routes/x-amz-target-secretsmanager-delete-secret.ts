import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSecretRequestSchema, DeleteSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerDeleteSecretRouter = t.router({
  postXAmzTargetSecretsmanagerDeleteSecret: t.procedure
    .input(DeleteSecretRequestSchema)
    .output(DeleteSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
