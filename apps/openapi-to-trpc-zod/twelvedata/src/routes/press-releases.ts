import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PressReleasesListParameters200ResponseSchema } from '../components'

const t = initTRPC.create()

export const pressReleasesRouter = t.router({
  getPressReleases: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        timezone: z.string().exactOptional(),
        language: z.string().exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(2n)
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
      }),
    )
    .output(PressReleasesListParameters200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
