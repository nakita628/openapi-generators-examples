import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetEarningsCalendar200ResponseSchema } from '../components'

const t = initTRPC.create()

export const earningsCalendarRouter = t.router({
  getEarningsCalendar: t.procedure
    .input(
      z.object({
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        format: FormatEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(2n)
          .exactOptional(),
      }),
    )
    .output(GetEarningsCalendar200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
