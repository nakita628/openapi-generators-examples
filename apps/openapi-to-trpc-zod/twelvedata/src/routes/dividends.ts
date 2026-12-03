import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDividends200ResponseSchema, RangeEnumSchema } from '../components'

const t = initTRPC.create()

export const dividendsRouter = t.router({
  getDividends: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        range: RangeEnumSchema.exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        adjust: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(GetDividends200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
