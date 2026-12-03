import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SalesSchema } from '../components'

const t = initTRPC.create()

export const salesRouter = t.router({
  getSalesCar: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        car_type: v.optional(v.picklist(['new', 'used']), 'used'),
        make: v.optional(v.string()),
        mm: v.optional(v.string()),
        ymm: v.optional(v.string()),
        ymmt: v.optional(v.string()),
        taxonomy_vin: v.optional(v.string()),
        state: v.optional(v.string()),
        city_state: v.optional(v.string()),
        vin: v.optional(v.string()),
        country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
      }),
    )
    .output(SalesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
