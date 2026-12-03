import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsAddonproviders: t.procedure.output(z.array(ProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsAddonprovidersProviderId: t.procedure
    .input(z.object({ provider_id: z.string() }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsAddonprovidersProviderIdVersions: t.procedure
    .input(z.object({ provider_id: z.string() }))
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
    .input(z.object({ for: z.string().exactOptional() }))
    .output(z.array(InstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsInstancesTypeVersion: t.procedure
    .input(
      z.object({
        type: z.string(),
        version: z.string(),
        for: z.string().exactOptional(),
        app: z.string().exactOptional(),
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
    .input(
      z.object({
        coupon: z.string().exactOptional(),
        orgaId: z.string().exactOptional(),
        currency: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsPrices: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsZones: t.procedure.output(z.array(ZoneSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
