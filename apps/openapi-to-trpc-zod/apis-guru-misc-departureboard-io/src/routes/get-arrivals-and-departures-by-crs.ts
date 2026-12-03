import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getArrivalsAndDeparturesByCRSRouter = t.router({
  getGetArrivalsAndDeparturesByCRSCRS: t.procedure
    .input(
      z.object({
        CRS: z.string().length(3),
        apiKey: z.string(),
        numServices: z.int().default(10).exactOptional(),
        timeOffset: z.int().min(-239).max(119).default(0).exactOptional(),
        timeWindow: z.int().min(0).default(120).exactOptional(),
        serviceDetails: z.boolean().default(true).exactOptional(),
        filterStation: z.string().exactOptional(),
        filterType: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
