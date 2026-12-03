import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  getCountry: t.procedure.input(v.object({ country: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCountryRegion: t.procedure
    .input(v.object({ country: v.string(), region: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrict: t.procedure
    .input(v.object({ country: v.string(), region: v.string(), district: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWard: t.procedure
    .input(
      v.object({ country: v.string(), region: v.string(), district: v.string(), ward: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWardStreet: t.procedure
    .input(
      v.object({
        country: v.string(),
        region: v.string(),
        district: v.string(),
        ward: v.string(),
        street: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
