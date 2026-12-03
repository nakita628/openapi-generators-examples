import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DailyStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCar: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        country: v.optional(v.picklist(['us', 'ca']), 'us'),
        car_type: v.optional(v.picklist(['new', 'used']), 'used'),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        taxonomy_vin: v.optional(v.string()),
        vin: v.optional(v.string()),
        state: v.optional(v.string()),
        city_state: v.optional(v.string()),
      }),
    )
    .output(DailyStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
