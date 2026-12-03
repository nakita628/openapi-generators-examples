import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  WebhookEndpointCreateInputSchema,
  WebhookEndpointSchema,
  WebhookEndpointsPaginatedSchema,
} from '../components'

export const getWebhookEndpoints = os
  .route({
    method: 'GET',
    path: '/webhook_endpoints',
    tags: ['webhook_endpoints'],
    summary: 'List all webhook endpoints',
    description:
      'This endpoint is used to list all webhook endpoints. The listed endpoints do not include their `signing_keys`.',
    successDescription: 'Webhook endpoints',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
    }),
  )
  .output(WebhookEndpointsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookEndpoints = os
  .route({
    method: 'POST',
    path: '/webhook_endpoints',
    tags: ['webhook_endpoints'],
    summary: 'Create a webhook endpoint',
    description:
      "This endpoint is used to create a webhook endpoint. An organization can have at most 10 webhook endpoints. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
    successDescription: 'Webhook endpoint created',
  })
  .input(WebhookEndpointCreateInputSchema)
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookEndpointsLagoId = os
  .route({
    method: 'GET',
    path: '/webhook_endpoints/{lago_id}',
    tags: ['webhook_endpoints'],
    summary: 'Retrieve a webhook endpoint',
    description:
      "This endpoint is used to retrieve an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
    successDescription: 'Webhook endpoint',
  })
  .input(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
  )
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhookEndpointsLagoId = os
  .route({
    method: 'PUT',
    path: '/webhook_endpoints/{lago_id}',
    tags: ['webhook_endpoints'],
    summary: 'Update a webhook endpoint',
    description:
      "This endpoint is used to update an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
    successDescription: 'Webhook endpoint updated',
  })
  .input(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      webhook_endpoint: v.partial(
        v.object({
          webhook_url: v.pipe(
            v.string(),
            v.description(
              'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
            ),
            v.metadata({ examples: ['https://foo.bar'] }),
          ),
          signature_algo: v.pipe(
            v.picklist(['jwt', 'hmac', 'standard_webhooks']),
            v.description(
              "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
            ),
            v.metadata({ examples: ['hmac'] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The name of the webhook endpoint.'),
            v.metadata({ examples: ['EC2-production'] }),
          ),
          event_types: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
            ),
            v.metadata({ examples: [['invoice.voided', 'customer.created']] }),
          ),
        }),
      ),
    }),
  )
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhookEndpointsLagoId = os
  .route({
    method: 'DELETE',
    path: '/webhook_endpoints/{lago_id}',
    tags: ['webhook_endpoints'],
    summary: 'Delete a webhook endpoint',
    description:
      'This endpoint is used to delete an existing webhook endpoint. The deleted endpoint does not include its `signing_keys`.',
    successDescription: 'Webhook endpoint deleted',
  })
  .input(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
  )
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
