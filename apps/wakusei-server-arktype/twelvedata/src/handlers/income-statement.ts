import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetIncomeStatement200ResponseSchema,
  GetIncomeStatementConsolidated200ResponseSchema,
  PeriodEnumSchema,
} from '../components'

export const getIncomeStatement = os
  .route({
    method: 'GET',
    path: '/income_statement',
    tags: ['fundamentals'],
    summary: 'Income statement',
    description:
      "The income statement endpoint provides detailed financial data on a company's income statement, including revenues, expenses, and net income for specified periods, either annually or quarterly. This endpoint is essential for retrieving comprehensive financial performance metrics of a company, allowing users to access historical and current financial results.",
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
  .output(GetIncomeStatement200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncomeStatementConsolidated = os
  .route({
    method: 'GET',
    path: '/income_statement/consolidated',
    tags: ['fundamentals'],
    summary: 'Income statement consolidated',
    description:
      "The income statement consolidated endpoint provides a company's raw income statement, detailing revenue, expenses, and net income for specified periods, either annually or quarterly. This data is essential for evaluating a company's financial performance over time, allowing users to access comprehensive financial results in a structured format.",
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
  .output(GetIncomeStatementConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
