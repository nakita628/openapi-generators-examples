import { os } from '@orpc/server'
import { WebhookV1Schema } from '../components'

export const getWebhook = os
  .route({
    method: 'GET',
    path: '/webhook',
    tags: ['Webhooks (v1) (deprecated)'],
    summary: 'Retrieve a webhook',
    description:
      'Get your webhook URL.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    deprecated: true,
    successDescription: 'The existing webhook',
  })
  .output(WebhookV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhook = os
  .route({
    method: 'POST',
    path: '/webhook',
    tags: ['Webhooks (v1) (deprecated)'],
    summary: 'Set a webhook',
    description:
      'Set up a webhook URL so that event notifications are pushed to the specified URL. Only HTTPS URLs are supported.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The webhook has been set up',
  })
  .input(WebhookV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhook = os
  .route({
    method: 'DELETE',
    path: '/webhook',
    tags: ['Webhooks (v1) (deprecated)'],
    summary: 'Delete a webhook',
    description:
      'Delete a webhook so that events are not sent to the specified URL any more.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The webhook has been deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
