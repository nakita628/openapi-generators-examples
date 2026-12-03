import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  WebhookDeletedSchema,
  WebhookListSchema,
  WebhookSchema,
} from '../components'

export const getWebhook = os
  .route({
    method: 'GET',
    path: '/webhook',
    tags: ['Webhook'],
    summary: 'List webhooks',
    description: 'Get a list of outbound webhooks that match the given scope-type and scope-id.',
    successDescription: 'A list of webhooks.',
  })
  .input(
    type({
      'scope-id': type('string.uuid'),
      'scope-type': type("'project'"),
      'is-enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(WebhookListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhook = os
  .route({
    method: 'POST',
    path: '/webhook',
    tags: ['Webhook'],
    summary: 'Create an outbound webhook',
    description: 'Creates an outbound webhook for the given scope.',
    successStatus: 201,
    successDescription: 'A webhook.',
  })
  .input(CreateWebhookRequestSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookWebhookId = os
  .route({
    method: 'GET',
    path: '/webhook/{webhook_id}',
    tags: ['Webhook'],
    summary: 'Get a webhook',
    description: 'Get an outbound webhook by id.',
    successDescription: 'A webhook.',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhookWebhookId = os
  .route({
    method: 'PUT',
    path: '/webhook/{webhook_id}',
    tags: ['Webhook'],
    summary: 'Update an outbound webhook',
    description: 'Updates an existing outbound webhook by its unique ID.',
    successDescription: 'A webhook.',
  })
  .input(
    type({
      webhook_id: type('string.uuid'),
      'name?': type('string').describe('Name of the webhook.'),
      'events?': type("'workflow-completed' | 'job-completed'")
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Events that will trigger the webhook.'),
      'url?': type('string').describe(
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      ),
      'signing-secret?': type('string').describe(
        'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      ),
      'verify-tls?': type('boolean').describe(
        'Whether to enforce TLS certificate verification when delivering the webhook.',
      ),
      'is-enabled?': type('boolean').describe(
        'Whether the webhook is enabled. Omit it to keep the current value.',
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhookWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhook/{webhook_id}',
    tags: ['Webhook'],
    summary: 'Delete an outbound webhook',
    description: 'Deletes an existing outbound webhook by its unique ID.',
    successDescription: 'A confirmation message.',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .output(WebhookDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
