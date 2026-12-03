import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PopularCarsSchema } from '../components'

const t = initTRPC.create()

export const popularRouter = t.router({
  getPopularCars: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        state: v.optional(v.string()),
        city_state: v.optional(v.string()),
        car_type: v.picklist(['new', 'used']),
        country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
      }),
    )
    .output(PopularCarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
