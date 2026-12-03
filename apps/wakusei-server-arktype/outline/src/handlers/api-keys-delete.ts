import { os } from '@orpc/server'
import { type } from 'arktype'

export const postApiKeysDelete = os
  .route({
    method: 'POST',
    path: '/apiKeys.delete',
    tags: ['ApiKeys'],
    summary: 'Delete an API key',
    description:
      'Permanently revoke an API key. Any requests made with the key afterwards will be rejected.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the API key.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
