import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FormatEnumSchema,
  GetEarnings200ResponseSchema,
  PeriodEarningsEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getEarnings = os
  .route({
    method: 'GET',
    path: '/earnings',
    tags: ['fundamentals'],
    summary: 'Earnings',
    description:
      "The earnings endpoint provides comprehensive earnings data for a specified company, including both the estimated and actual Earnings Per Share (EPS) figures. This endpoint delivers historical earnings information, allowing users to track a company's financial performance over time.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      type: v.optional(TypeEnumSchema),
      period: v.optional(PeriodEarningsEnumSchema),
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      ),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      dp: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '2',
        ),
      ),
    }),
  )
  .output(GetEarnings200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
