import { os } from '@orpc/server'
import { type } from 'arktype'

export const putWebhooksFirehose = os
  .route({
    method: 'PUT',
    path: '/webhooks/firehose',
    tags: ['Webhooks 🧪'],
    summary: 'Update Firehose Webhook',
    successStatus: 204,
  })
  .input(
    type({
      'secret?': type('string').describe(
        'A cryptographically secure secret, generated and provided by your client',
      ),
      'url?': type('string').describe(
        'The HTTPS url to which Enode should POST the event payload when a watched property changes',
      ),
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
