import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CredentialsWithSecretSchema, SetupSchema, SetupStateSchema } from '../components'

const t = initTRPC.create()

export const setupLakefsRouter = t.router({
  getSetupLakefs: t.procedure.output(Schema.toStandardSchemaV1(SetupStateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSetupLakefs: t.procedure
    .input(Schema.toStandardSchemaV1(SetupSchema))
    .output(Schema.toStandardSchemaV1(CredentialsWithSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
