import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'type?': TypeEnumSchema,
      'period?': PeriodEarningsEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetEarnings200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
