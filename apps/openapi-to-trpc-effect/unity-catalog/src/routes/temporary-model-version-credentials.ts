import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GenerateTemporaryModelVersionCredentialSchema,
  TemporaryCredentialsSchema,
} from '../components'

const t = initTRPC.create()

export const temporaryModelVersionCredentialsRouter = t.router({
  postTemporaryModelVersionCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateTemporaryModelVersionCredentialSchema))
    .output(Schema.toStandardSchemaV1(TemporaryCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
