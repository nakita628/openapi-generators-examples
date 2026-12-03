import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('fee.tax_provider_error'),
      object_type: z.literal('tax_provider_fee_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      tax_provider_fee_error: FeeTaxProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
