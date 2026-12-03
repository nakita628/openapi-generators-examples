import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateTemporaryTableCredentialSchema, TemporaryCredentialsSchema } from '../components'

const t = initTRPC.create()

export const temporaryTableCredentialsRouter = t.router({
  postTemporaryTableCredentials: t.procedure
    .input(GenerateTemporaryTableCredentialSchema)
    .output(TemporaryCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
