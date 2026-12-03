import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const preprintProvidersRouter = t.router({
  getPreprintProviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPreprintProvidersPreprintProviderId: t.procedure
    .input(z.object({ preprint_provider_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdLicenses: t.procedure
    .input(z.object({ preprint_provider_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdPreprints: t.procedure
    .input(z.object({ preprint_provider_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdTaxonomies: t.procedure
    .input(z.object({ preprint_provider_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
