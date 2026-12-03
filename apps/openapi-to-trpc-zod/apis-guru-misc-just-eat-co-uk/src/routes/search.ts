import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AutoCompleteSearchResponseSchema, RestaurantSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAutocompleteTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        searchTerm: z.string(),
        latlong: z.array(z.number()).length(2),
        limit: z.number().exactOptional(),
      }),
    )
    .output(AutoCompleteSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchRestaurantsTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        searchTerm: z.string(),
        latlong: z.array(z.number()).length(2),
        limit: z.number().exactOptional(),
      }),
    )
    .output(RestaurantSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
