import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'scope-id': z.uuid(),
      'scope-type': z.literal('project'),
      'is-enabled': z.stringbool().exactOptional(),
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
  .input(z.object({ webhook_id: z.uuid() }))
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
    z.object({
      webhook_id: z.uuid(),
      name: z
        .string()
        .meta({ description: 'Name of the webhook.', examples: ['my-webhook'] })
        .exactOptional(),
      events: z
        .array(z.enum(['workflow-completed', 'job-completed']))
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description: 'Events that will trigger the webhook.',
          examples: [['workflow-completed', 'job-completed']],
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
          examples: ['https://example.com/hooks/circleci'],
        })
        .exactOptional(),
      'signing-secret': z
        .string()
        .meta({
          description:
            'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
          examples: ['super-secret-value'],
        })
        .exactOptional(),
      'verify-tls': z
        .boolean()
        .meta({
          description:
            'Whether to enforce TLS certificate verification when delivering the webhook.',
          examples: [true],
        })
        .exactOptional(),
      'is-enabled': z
        .boolean()
        .meta({
          description: 'Whether the webhook is enabled. Omit it to keep the current value.',
          examples: [false],
        })
        .exactOptional(),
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
  .input(z.object({ webhook_id: z.uuid() }))
  .output(WebhookDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
