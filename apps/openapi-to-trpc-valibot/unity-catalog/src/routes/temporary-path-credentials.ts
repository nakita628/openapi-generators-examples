import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateTemporaryPathCredentialSchema, TemporaryCredentialsSchema } from '../components'

const t = initTRPC.create()

export const temporaryPathCredentialsRouter = t.router({
  postTemporaryPathCredentials: t.procedure
    .input(GenerateTemporaryPathCredentialSchema)
    .output(TemporaryCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
