import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      period: PeriodEnumSchema.exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      period: PeriodEnumSchema.exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
    }),
  )
  .output(GetIncomeStatementConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
