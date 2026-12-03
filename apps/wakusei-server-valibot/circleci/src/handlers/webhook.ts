import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'scope-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'scope-type': v.literal('project'),
      'is-enabled': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(
    v.object({
      webhook_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      webhook_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the webhook.'),
          v.metadata({ examples: ['my-webhook'] }),
        ),
      ),
      events: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.picklist(['workflow-completed', 'job-completed'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Events that will trigger the webhook.'),
          v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
          ),
          v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
        ),
      ),
      'signing-secret': v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
          ),
          v.metadata({ examples: ['super-secret-value'] }),
        ),
      ),
      'verify-tls': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to enforce TLS certificate verification when delivering the webhook.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'is-enabled': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the webhook is enabled. Omit it to keep the current value.'),
          v.metadata({ examples: [false] }),
        ),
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
  .input(
    v.object({
      webhook_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(WebhookDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
