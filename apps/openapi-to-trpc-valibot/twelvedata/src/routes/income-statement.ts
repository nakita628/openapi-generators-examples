import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetIncomeStatement200ResponseSchema,
  GetIncomeStatementConsolidated200ResponseSchema,
  PeriodEnumSchema,
} from '../components'

const t = initTRPC.create()

export const incomeStatementRouter = t.router({
  getIncomeStatement: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          6n,
        ),
      }),
    )
    .output(GetIncomeStatement200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncomeStatementConsolidated: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
        period: v.optional(PeriodEnumSchema),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        outputsize: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          6n,
        ),
      }),
    )
    .output(GetIncomeStatementConsolidated200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
