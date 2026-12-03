import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateTemporaryVolumeCredentialSchema, TemporaryCredentialsSchema } from '../components'

const t = initTRPC.create()

export const temporaryVolumeCredentialsRouter = t.router({
  postTemporaryVolumeCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateTemporaryVolumeCredentialSchema))
    .output(Schema.toStandardSchemaV1(TemporaryCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
