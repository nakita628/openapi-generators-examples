import { os } from '@orpc/server'
import * as z from 'zod'

export const putWebhooksFirehose = os
  .route({
    method: 'PUT',
    path: '/webhooks/firehose',
    tags: ['Webhooks 🧪'],
    summary: 'Update Firehose Webhook',
    successStatus: 204,
  })
  .input(
    z.object({
      secret: z
        .string()
        .meta({
          description: 'A cryptographically secure secret, generated and provided by your client',
          examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'The HTTPS url to which Enode should POST the event payload when a watched property changes',
          examples: ['https://brainpower.co/enode-webhooks/firehose'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksFirehoseTest = os
  .route({
    method: 'POST',
    path: '/webhooks/firehose/test',
    tags: ['Webhooks 🧪'],
    summary: 'Test Firehose Webhook',
    description: 'Trigger a test payload to be sent to your configured Firehose Webhook url.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
