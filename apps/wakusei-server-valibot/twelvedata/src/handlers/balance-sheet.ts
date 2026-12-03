import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(GetBalanceSheetConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
