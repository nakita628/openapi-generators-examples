import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEod200ResponseSchema, TypeEnumSchema } from '../components'

const t = initTRPC.create()

export const eodRouter = t.router({
  getEod: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        cusip: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        date: z.string().exactOptional(),
        prepost: z.boolean().default(false).exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetEod200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
