import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SplitsCalendarResponseItemSchema } from '../components'

const t = initTRPC.create()

export const splitsCalendarRouter = t.router({
  getSplitsCalendar: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(100n)
          .exactOptional(),
        page: z.string().default('1').exactOptional(),
      }),
    )
    .output(z.array(SplitsCalendarResponseItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
