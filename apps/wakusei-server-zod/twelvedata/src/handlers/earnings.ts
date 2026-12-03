import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      type: TypeEnumSchema.exactOptional(),
      period: PeriodEarningsEnumSchema.exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
    }),
  )
  .output(GetEarnings200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
