import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEdgarFilingsArchive200ResponseSchema } from '../components'

const t = initTRPC.create()

export const edgarFilingsRouter = t.router({
  getEdgarFilingsArchive: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        form_type: z.string().exactOptional(),
        filled_from: z.string().exactOptional(),
        filled_to: z.string().exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
      }),
    )
    .output(GetEdgarFilingsArchive200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
