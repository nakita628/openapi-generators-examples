import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateTemporaryTableCredentialSchema, TemporaryCredentialsSchema } from '../components'

const t = initTRPC.create()

export const temporaryTableCredentialsRouter = t.router({
  postTemporaryTableCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateTemporaryTableCredentialSchema))
    .output(Schema.toStandardSchemaV1(TemporaryCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
