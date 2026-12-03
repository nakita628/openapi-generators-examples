import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getCountry: t.procedure.input(z.object({ country: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCountryRegion: t.procedure
    .input(z.object({ country: z.string(), region: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrict: t.procedure
    .input(z.object({ country: z.string(), region: z.string(), district: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWard: t.procedure
    .input(
      z.object({ country: z.string(), region: z.string(), district: z.string(), ward: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWardStreet: t.procedure
    .input(
      z.object({
        country: z.string(),
        region: z.string(),
        district: z.string(),
        ward: z.string(),
        street: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
