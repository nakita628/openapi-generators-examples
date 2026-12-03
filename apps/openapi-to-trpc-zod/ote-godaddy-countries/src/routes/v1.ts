import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArrayOfCountrySchema, ArrayOfCountrySummarySchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Countries: t.procedure
    .input(
      z.object({
        marketId: z.string(),
        regionTypeId: z.int().exactOptional(),
        regionName: z.string().exactOptional(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    )
    .output(ArrayOfCountrySummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountriesCountryKey: t.procedure
    .input(
      z.object({
        countryKey: z.string(),
        marketId: z.string(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    )
    .output(ArrayOfCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
