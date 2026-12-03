import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const preprintProvidersRouter = t.router({
  getPreprintProviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPreprintProvidersPreprintProviderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdPreprints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdTaxonomies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
