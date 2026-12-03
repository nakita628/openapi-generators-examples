import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DailyStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCar: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        country: z.enum(['us', 'ca']).default('us').exactOptional(),
        car_type: z.enum(['new', 'used']).default('used').exactOptional(),
        ymm: z.string().exactOptional(),
        ymmt: z.string().exactOptional(),
        taxonomy_vin: z.string().exactOptional(),
        vin: z.string().exactOptional(),
        state: z.string().exactOptional(),
        city_state: z.string().exactOptional(),
      }),
    )
    .output(DailyStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
