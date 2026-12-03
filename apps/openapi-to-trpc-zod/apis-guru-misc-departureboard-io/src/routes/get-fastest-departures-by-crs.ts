import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getFastestDeparturesByCRSRouter = t.router({
  getGetFastestDeparturesByCRSCRS: t.procedure
    .input(
      z.object({
        CRS: z.string().length(3),
        apiKey: z.string(),
        filterList: z.string(),
        timeOffset: z.int().min(-239).max(119).default(0).exactOptional(),
        timeWindow: z.int().min(0).default(120).exactOptional(),
        serviceDetails: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
