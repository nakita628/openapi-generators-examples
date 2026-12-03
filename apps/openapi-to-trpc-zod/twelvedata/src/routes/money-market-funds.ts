import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FormatMoneyMarketFundsListEnumSchema,
  GetMoneyMarketFundsList200ResponseSchema,
  GetMoneyMarketFundsWorld200ResponseSchema,
} from '../components'

const t = initTRPC.create()

export const moneyMarketFundsRouter = t.router({
  getMoneyMarketFundsList: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        format: FormatMoneyMarketFundsListEnumSchema.exactOptional(),
        delimiter: z.string().default(';').exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(100n)
          .exactOptional(),
      }),
    )
    .output(GetMoneyMarketFundsList200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoneyMarketFundsWorld: t.procedure
    .input(
      z.object({
        symbol: z.string().exactOptional(),
        figi: z.string().exactOptional(),
        isin: z.string().exactOptional(),
        dp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(5n)
          .exactOptional(),
      }),
    )
    .output(GetMoneyMarketFundsWorld200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
