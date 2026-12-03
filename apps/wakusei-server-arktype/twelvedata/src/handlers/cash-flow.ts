import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetCashFlow200ResponseSchema,
  GetCashFlowConsolidated200ResponseSchema,
  PeriodEnumSchema,
} from '../components'

export const getCashFlow = os
  .route({
    method: 'GET',
    path: '/cash_flow',
    tags: ['fundamentals'],
    summary: 'Cash flow',
    description:
      "The cash flow endpoint provides detailed information on a company's cash flow activities, including the net cash and cash equivalents moving in and out of the business. This data includes operating, investing, and financing cash flows, offering a comprehensive view of the company's liquidity and financial health.",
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
      'period?': PeriodEnumSchema,
      'start_date?': type('string'),
      'end_date?': type('string'),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetCashFlow200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCashFlowConsolidated = os
  .route({
    method: 'GET',
    path: '/cash_flow/consolidated',
    tags: ['fundamentals'],
    summary: 'Cash flow consolidated',
    description:
      "The cash flow consolidated endpoint provides raw data on a company's consolidated cash flow, including the net cash and cash equivalents moving in and out of the business. It returns information on operating, investing, and financing activities, helping users track liquidity and financial health over a specified period.",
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
      'period?': PeriodEnumSchema,
      'start_date?': type('string'),
      'end_date?': type('string'),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetCashFlowConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
