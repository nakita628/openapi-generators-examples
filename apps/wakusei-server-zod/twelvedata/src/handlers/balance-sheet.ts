import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetBalanceSheet200ResponseSchema,
  GetBalanceSheetConsolidated200ResponseSchema,
  PeriodEnumSchema,
} from '../components'

export const getBalanceSheet = os
  .route({
    method: 'GET',
    path: '/balance_sheet',
    tags: ['fundamentals'],
    summary: 'Balance sheet',
    description:
      "The balance sheet endpoint provides a detailed financial statement for a company, outlining its assets, liabilities, and shareholders' equity. This endpoint returns structured data that includes current and non-current assets, total liabilities, and equity figures, enabling users to assess a company's financial health and stability.",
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
  .output(GetBalanceSheet200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalanceSheetConsolidated = os
  .route({
    method: 'GET',
    path: '/balance_sheet/consolidated',
    tags: ['fundamentals'],
    summary: 'Balance sheet consolidated',
    description:
      "The balance sheet consolidated endpoint provides a detailed overview of a company's raw balance sheet, including a comprehensive summary of its assets, liabilities, and shareholders' equity. This endpoint is useful for retrieving financial data that reflects the overall financial position of a company, allowing users to access critical information about its financial health and structure.",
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
  .output(GetBalanceSheetConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
