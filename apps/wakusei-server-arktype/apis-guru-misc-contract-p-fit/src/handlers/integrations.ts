import { os } from '@orpc/server'
import { type } from 'arktype'
import { IntegrationModelGetSchema } from '../components'

export const getIntegrations = os
  .route({
    method: 'GET',
    path: '/integrations/',
    tags: ['integrations'],
    summary: 'Get all integrations',
    description:
      'Return the list of set up integrations\n\n**Permission required:** read_integrations',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrations = os
  .route({
    method: 'POST',
    path: '/integrations/',
    tags: ['integrations'],
    summary: 'Create integration',
    description:
      'Create a new integration. Each type of integration has its own initialization logic and thus may\nyield suitable error codes depending on the underlying issue, such as credentials or connectivity issue.\n\n**Permission required:** edit_integrations',
    successDescription: 'Success',
  })
  .input(IntegrationModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsIntegrationId = os
  .route({
    method: 'GET',
    path: '/integrations/{integration_id}',
    tags: ['integrations'],
    summary: 'Get integration attributes',
    description:
      'Return the given integration attributes\n\n**Permission required:** read_integrations',
    successDescription: 'Success',
  })
  .input(type({ integration_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/integrations/{integration_id}',
    tags: ['integrations'],
    summary: 'Delete an integration',
    description:
      'Delete the given integration.\n\n**WARNING** This will completely remove the integration, this is not recoverable\n\n**Permission required:** edit_integrations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ integration_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIntegrationsIntegrationId = os
  .route({
    method: 'PATCH',
    path: '/integrations/{integration_id}',
    tags: ['integrations'],
    summary: 'Update integration',
    description:
      'Update the given integration attributes\n\n**Permission required:** edit_integrations',
    successDescription: 'Success',
  })
  .input(
    type({
      integration_id: type('string'),
      'type?': type(
        "'webhook' | 'dropbox' | 'office365' | 'email' | 'imap' | 'sftp' | 'smtp' | 'service_bus'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsIntegrationIdActivate = os
  .route({ method: 'GET', path: '/integrations/{integration_id}/activate', tags: ['integrations'] })
  .input(type({ integration_id: type('string'), secret: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
