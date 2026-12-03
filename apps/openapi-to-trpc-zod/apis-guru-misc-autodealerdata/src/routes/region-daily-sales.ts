import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const regionDailySalesRouter = t.router({
  getRegionDailySales: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        brandName: z.string(),
        regionName: z.string(),
        day: z.iso.date(),
      }),
    )
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
