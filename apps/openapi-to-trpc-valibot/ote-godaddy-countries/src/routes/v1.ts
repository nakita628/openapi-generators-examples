import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArrayOfCountrySchema, ArrayOfCountrySummarySchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Countries: t.procedure
    .input(
      v.object({
        marketId: v.string(),
        regionTypeId: v.optional(v.pipe(v.number(), v.integer())),
        regionName: v.optional(v.string()),
        sort: v.optional(v.picklist(['key', 'label']), 'key'),
        order: v.optional(v.picklist(['ascending', 'descending']), 'ascending'),
      }),
    )
    .output(ArrayOfCountrySummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountriesCountryKey: t.procedure
    .input(
      v.object({
        countryKey: v.string(),
        marketId: v.string(),
        sort: v.optional(v.picklist(['key', 'label']), 'key'),
        order: v.optional(v.picklist(['ascending', 'descending']), 'ascending'),
      }),
    )
    .output(ArrayOfCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
