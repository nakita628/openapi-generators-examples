import { os } from '@orpc/server'
import { ApiKeyEntitySchema } from '../components'

export const getApiKey = os
  .route({
    method: 'GET',
    path: '/api_key',
    tags: ['api_key'],
    summary:
      'Show information about current API key.  (Requires current API connection to be using an API key.)',
    description:
      'Show information about current API key.  (Requires current API connection to be using an API key.)',
    successDescription: 'The ApiKey object.',
  })
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKey = os
  .route({
    method: 'DELETE',
    path: '/api_key',
    tags: ['api_key'],
    summary: 'Delete current API key.  (Requires current API connection to be using an API key.)',
    description:
      'Delete current API key.  (Requires current API connection to be using an API key.)',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKey = os
  .route({
    method: 'PATCH',
    path: '/api_key',
    tags: ['api_key'],
    summary: 'Update current API key.  (Requires current API connection to be using an API key.)',
    description:
      'Update current API key.  (Requires current API connection to be using an API key.)',
    successDescription: 'The ApiKey object.',
  })
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
