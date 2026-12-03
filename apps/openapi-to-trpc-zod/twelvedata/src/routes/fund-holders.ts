import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetFundHolders200ResponseSchema } from '../components'

const t = initTRPC.create()

export const fundHoldersRouter = t.router({
  getFundHolders: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(GetFundHolders200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
