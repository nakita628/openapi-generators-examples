import { os } from '@orpc/server'
import * as z from 'zod'

export const getPublicLists = os
  .route({
    method: 'GET',
    path: '/public/lists',
    tags: ['Public'],
    description: 'returns the list of public lists with minimal fields',
    successDescription: 'response',
  })
  .output(z.array(z.object({ uuid: z.string().exactOptional(), name: z.string().exactOptional() })))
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
    z.object({
      name: z.string().exactOptional(),
      email: z.string().exactOptional(),
      list_uuids: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ has_optin: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
