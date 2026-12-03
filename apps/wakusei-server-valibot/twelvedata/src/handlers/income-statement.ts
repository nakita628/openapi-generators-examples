import { os } from '@orpc/server'
import * as v from 'valibot'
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
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '6',
        ),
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
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '6',
        ),
      ),
    }),
  )
  .output(GetIncomeStatementConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
