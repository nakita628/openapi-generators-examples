import { os } from '@orpc/server'
import { type } from 'arktype'
import { FeeTaxProviderErrorObjectSchema } from '../components'

export const postFeeTaxProviderError = os
  .route({
    method: 'POST',
    path: '/fee_tax_provider_error',
    summary: 'An error was encountered while fetching taxes for a fee on a tax provider',
    description: 'An error was encountered while fetching taxes for a fee on a tax provider',
    deprecated: true,
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'fee.tax_provider_error'",
      object_type: "'tax_provider_fee_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      tax_provider_fee_error: FeeTaxProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
