import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsAddonproviders: t.procedure.output(v.array(ProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsAddonprovidersProviderId: t.procedure
    .input(v.object({ provider_id: v.string() }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsAddonprovidersProviderIdVersions: t.procedure
    .input(v.object({ provider_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsCountries: t.procedure.output(CountrySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsCountrycodes: t.procedure.output(CountrySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsInstances: t.procedure
    .input(v.partial(v.object({ for: v.string() })))
    .output(v.array(InstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsInstancesTypeVersion: t.procedure
    .input(
      v.object({
        type: v.string(),
        version: v.string(),
        for: v.optional(v.string()),
        app: v.optional(v.string()),
      }),
    )
    .output(InstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsMfaKinds: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsPackages: t.procedure
    .input(v.partial(v.object({ coupon: v.string(), orgaId: v.string(), currency: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsPrices: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsZones: t.procedure.output(v.array(ZoneSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
