import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PopularCarsSchema } from '../components'

const t = initTRPC.create()

export const popularRouter = t.router({
  getPopularCars: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        state: z.string().exactOptional(),
        city_state: z.string().exactOptional(),
        car_type: z.enum(['new', 'used']),
        country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
      }),
    )
    .output(PopularCarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
