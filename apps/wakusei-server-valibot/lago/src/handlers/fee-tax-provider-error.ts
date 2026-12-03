import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('fee.tax_provider_error'),
      object_type: v.literal('tax_provider_fee_error'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      tax_provider_fee_error: FeeTaxProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
