import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      form_type: v.optional(v.string()),
      filled_from: v.optional(v.string()),
      filled_to: v.optional(v.string()),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      ),
    }),
  )
  .output(GetEdgarFilingsArchive200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
