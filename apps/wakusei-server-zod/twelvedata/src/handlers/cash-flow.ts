import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(GetCashFlowConsolidated200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
