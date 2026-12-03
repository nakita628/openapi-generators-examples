import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FormatEnumSchema,
  GetMutualFundsFamily200ResponseSchema,
  GetMutualFundsList200ResponseSchema,
  GetMutualFundsType200ResponseSchema,
  GetMutualFundsWorld200ResponseSchema,
  GetMutualFundsWorldComposition200ResponseSchema,
  GetMutualFundsWorldPerformance200ResponseSchema,
  GetMutualFundsWorldPurchaseInfo200ResponseSchema,
  GetMutualFundsWorldRatings200ResponseSchema,
  GetMutualFundsWorldRisk200ResponseSchema,
  GetMutualFundsWorldSummary200ResponseSchema,
  GetMutualFundsWorldSustainability200ResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mutualFundsRouter = t.router({
  getMutualFundsFamily: t.procedure
    .input(v.partial(v.object({ fund_family: v.string(), country: v.string() })))
    .output(GetMutualFundsFamily200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsList: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        cik: v.optional(v.string()),
        country: v.optional(v.string()),
        fund_family: v.optional(v.string()),
        fund_type: v.optional(v.string()),
        performance_rating: v.optional(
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
        ),
        risk_rating: v.optional(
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
        ),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        dp: v.optional(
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
          5n,
        ),
        page: v.optional(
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
          1n,
        ),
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
          100n,
        ),
      }),
    )
    .output(GetMutualFundsList200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsType: t.procedure
    .input(v.partial(v.object({ fund_type: v.string(), country: v.string() })))
    .output(GetMutualFundsType200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorld: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorld200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldComposition: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorldComposition200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldPerformance: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorldPerformance200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldPurchaseInfo: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorldPurchaseInfo200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldRatings: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorldRatings200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldRisk: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorldRisk200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldSummary: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorldSummary200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldSustainability: t.procedure
    .input(
      v.object({
        symbol: v.optional(v.string()),
        figi: v.optional(v.string()),
        isin: v.optional(v.string()),
        cusip: v.optional(v.string()),
        country: v.optional(v.string()),
        dp: v.optional(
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
          5n,
        ),
      }),
    )
    .output(GetMutualFundsWorldSustainability200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
