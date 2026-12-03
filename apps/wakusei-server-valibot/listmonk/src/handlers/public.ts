import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPublicLists = os
  .route({
    method: 'GET',
    path: '/public/lists',
    tags: ['Public'],
    description: 'returns the list of public lists with minimal fields',
    successDescription: 'response',
  })
  .output(v.array(v.partial(v.object({ uuid: v.string(), name: v.string() }))))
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
  .input(
    v.partial(v.object({ name: v.string(), email: v.string(), list_uuids: v.array(v.string()) })),
  )
  .output(v.partial(v.object({ has_optin: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
