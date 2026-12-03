import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateTemporaryPathCredentialSchema, TemporaryCredentialsSchema } from '../components'

const t = initTRPC.create()

export const temporaryPathCredentialsRouter = t.router({
  postTemporaryPathCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateTemporaryPathCredentialSchema))
    .output(Schema.toStandardSchemaV1(TemporaryCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
