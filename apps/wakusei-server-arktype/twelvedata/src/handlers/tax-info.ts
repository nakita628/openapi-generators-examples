import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetTaxInfo200ResponseSchema } from '../components'

export const getTaxInfo = os
  .route({
    method: 'GET',
    path: '/tax_info',
    tags: ['regulatory'],
    summary: 'Tax information',
    description:
      'The tax information endpoint provides detailed tax-related data for a specified financial instrument, including applicable tax rates and relevant tax codes. This information is essential for users needing to understand the tax implications associated with trading or investing in specific instruments.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'isin?': type('string'),
      'figi?': type('string'),
      'cusip?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
    }),
  )
  .output(GetTaxInfo200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
