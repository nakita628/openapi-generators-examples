import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProviderSchema, ProviderTemplateFunctionSchema } from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(ProviderSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProvider: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ProviderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(ProviderTemplateFunctionSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
