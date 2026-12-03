import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(GetCashFlowConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
