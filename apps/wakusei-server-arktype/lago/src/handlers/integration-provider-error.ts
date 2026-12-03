import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'integration.provider_error'",
      object_type: "'provider_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      provider_error: IntegrationProviderErrorObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
