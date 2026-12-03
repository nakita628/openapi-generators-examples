import { os } from '@orpc/server'
import { type } from 'arktype'
import { SecuredApiKeyRestrictionsSchema } from '../components'

export const getGenerateSecuredApiKey = os
  .route({
    method: 'GET',
    path: '/generateSecuredApiKey',
    tags: ['search'],
    summary: 'Create secured API keys',
    description:
      "Generates a secured API key without any requests to Algolia's servers.\n\nSecured API keys are API keys that you generate on your server without any API request to Algolia.\nUse secured API keys when you can't update client-side code, such as in mobile apps,\nor when you need to restrict access to part of an index for each user.\n\nWhen users start searching, your app requests a short-lived secured API key from your server instead of using the Search API key.\nYour server uses this method to generate the secured API key with restrictions such as filters, index access restrictions,\nor expiration times, and returns it to your app. The API key gets longer as you add restrictions.\n\nYou can't create secured API keys from other secured API keys or from your Admin API key.\nThe generated API key can have the same restrictions as the parent API key, or be more restrictive.\n",
  })
  .input(type({ parentApiKey: type('string'), restrictions: SecuredApiKeyRestrictionsSchema }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
