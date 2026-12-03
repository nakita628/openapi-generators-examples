import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const preprintProvidersRouter = t.router({
  getPreprintProviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPreprintProvidersPreprintProviderId: t.procedure
    .input(v.object({ preprint_provider_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdLicenses: t.procedure
    .input(v.object({ preprint_provider_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdPreprints: t.procedure
    .input(v.object({ preprint_provider_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdTaxonomies: t.procedure
    .input(v.object({ preprint_provider_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
