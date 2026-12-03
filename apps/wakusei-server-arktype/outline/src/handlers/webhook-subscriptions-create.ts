import { os } from '@orpc/server'
import { type } from 'arktype'
import { WebhookSubscriptionSchema } from '../components'

export const postWebhookSubscriptionsCreate = os
  .route({
    method: 'POST',
    path: '/webhookSubscriptions.create',
    tags: ['WebhookSubscriptions'],
    summary: 'Create a webhook subscription',
    description:
      'Create a webhook subscription for the workspace. Only workspace administrators can access this endpoint.',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A descriptive name for the webhook subscription.'),
      url: type('string.url')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        ),
      'secret?': type('string | null').describe(
        'An optional secret used to sign webhook requests.',
      ),
      events: type('string[]').describe(
        'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
      ),
    }),
  )
  .output(type({ 'data?': WebhookSubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
