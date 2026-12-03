import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SalesSchema } from '../components'

const t = initTRPC.create()

export const salesRouter = t.router({
  getSalesCar: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        car_type: z.enum(['new', 'used']).default('used').exactOptional(),
        make: z.string().exactOptional(),
        mm: z.string().exactOptional(),
        ymm: z.string().exactOptional(),
        ymmt: z.string().exactOptional(),
        taxonomy_vin: z.string().exactOptional(),
        state: z.string().exactOptional(),
        city_state: z.string().exactOptional(),
        vin: z.string().exactOptional(),
        country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
      }),
    )
    .output(SalesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
