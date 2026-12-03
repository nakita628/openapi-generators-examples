import { os } from '@orpc/server'
import { WebhookPublicKeySchema } from '../components'

export const getWebhooksPublicKey = os
  .route({
    method: 'GET',
    path: '/webhooks/public_key',
    tags: ['webhooks'],
    summary: 'Retrieve webhook public key',
    description:
      '**Deprecated.** Use `GET /webhooks/json_public_key` instead. This endpoint is used to retrieve the public key used to verify the webhook signature.',
    deprecated: true,
    successDescription: 'Public key',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJsonPublicKey = os
  .route({
    method: 'GET',
    path: '/webhooks/json_public_key',
    tags: ['webhooks'],
    summary: 'Retrieve webhook public key (JSON)',
    description:
      'This endpoint is used to retrieve the public key used to verify the webhook signature, wrapped in a JSON object. Prefer this endpoint over the deprecated `GET /webhooks/public_key`.',
    successDescription: 'Public key',
  })
  .output(WebhookPublicKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
