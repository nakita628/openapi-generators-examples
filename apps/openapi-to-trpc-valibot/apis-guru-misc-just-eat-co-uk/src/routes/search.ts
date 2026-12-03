import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AutoCompleteSearchResponseSchema, RestaurantSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAutocompleteTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        searchTerm: v.string(),
        latlong: v.pipe(v.array(v.number()), v.length(2)),
        limit: v.optional(v.number()),
      }),
    )
    .output(AutoCompleteSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchRestaurantsTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        searchTerm: v.string(),
        latlong: v.pipe(v.array(v.number()), v.length(2)),
        limit: v.optional(v.number()),
      }),
    )
    .output(RestaurantSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
