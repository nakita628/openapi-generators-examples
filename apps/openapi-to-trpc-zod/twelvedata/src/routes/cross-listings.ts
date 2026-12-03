import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetCrossListings200ResponseSchema } from '../components'

const t = initTRPC.create()

export const crossListingsRouter = t.router({
  getCrossListings: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(GetCrossListings200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
