import { os } from '@orpc/server'
import * as z from 'zod'
import { IntegrationProviderErrorObjectSchema } from '../components'

export const postIntegrationProviderError = os
  .route({
    method: 'POST',
    path: '/integration_provider_error',
    summary: 'An error was encountered while processing data on an integration',
    description: 'An error was encountered while processing data on an integration',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('integration.provider_error'),
      object_type: z.literal('provider_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      provider_error: IntegrationProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
