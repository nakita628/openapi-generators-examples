import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPublicLists = os
  .route({
    method: 'GET',
    path: '/public/lists',
    tags: ['Public'],
    description: 'returns the list of public lists with minimal fields',
    successDescription: 'response',
  })
  .output(type(type({ 'uuid?': 'string', 'name?': 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicSubscription = os
  .route({
    method: 'POST',
    path: '/public/subscription',
    tags: ['Public'],
    description:
      'Requires app.enable_public_subscription_api (disabled by default). Independent of the public subscription page and does not enforce CAPTCHA. Configure rate limits or access restrictions at your reverse proxy as needed.',
    successDescription: 'response',
  })
  .input(type({ 'name?': 'string', 'email?': 'string', 'list_uuids?': 'string[]' }))
  .output(type({ 'has_optin?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
