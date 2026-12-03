import { os } from '@orpc/server'
import * as z from 'zod'
import { GetEdgarFilingsArchive200ResponseSchema } from '../components'

export const getEdgarFilingsArchive = os
  .route({
    method: 'GET',
    path: '/edgar_filings/archive',
    tags: ['regulatory'],
    summary: 'EDGAR fillings',
    description:
      "The EDGAR fillings endpoint provides access to a comprehensive collection of financial documents submitted to the SEC, including real-time and historical forms, filings, and exhibits. Users can retrieve detailed information about company disclosures, financial statements, and regulatory submissions, enabling them to access essential compliance and financial data directly from the SEC's EDGAR system.",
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
      form_type: z.string().exactOptional(),
      filled_from: z.string().exactOptional(),
      filled_to: z.string().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      page_size: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    }),
  )
  .output(GetEdgarFilingsArchive200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
