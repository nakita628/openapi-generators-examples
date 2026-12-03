import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HistoricalListingSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistoryCarUkVrm: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        vrm: v.string(),
        page: v.optional(v.number()),
        include_duplicates: v.optional(v.boolean()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
      }),
    )
    .output(v.array(HistoricalListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHistoryCarVin: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        vin: v.pipe(v.string(), v.minCodePoints(10)),
        fields: v.optional(v.string()),
        page: v.optional(v.number()),
        include_duplicates: v.optional(v.boolean()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
      }),
    )
    .output(v.array(HistoricalListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
