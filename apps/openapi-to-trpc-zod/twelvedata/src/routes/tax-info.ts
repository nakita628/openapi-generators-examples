import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTaxInfo200ResponseSchema } from '../components'

const t = initTRPC.create()

export const taxInfoRouter = t.router({
  getTaxInfo: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
      }),
    )
    .output(GetTaxInfo200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
