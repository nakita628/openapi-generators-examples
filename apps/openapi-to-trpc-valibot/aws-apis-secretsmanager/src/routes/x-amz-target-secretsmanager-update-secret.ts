import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSecretRequestSchema, UpdateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerUpdateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerUpdateSecret: t.procedure
    .input(UpdateSecretRequestSchema)
    .output(UpdateSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
