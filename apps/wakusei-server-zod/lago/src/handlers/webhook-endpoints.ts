import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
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
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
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
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      webhook_endpoint: z.object({
        webhook_url: z
          .string()
          .meta({
            description:
              'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
            examples: ['https://foo.bar'],
          })
          .exactOptional(),
        signature_algo: z
          .enum(['jwt', 'hmac', 'standard_webhooks'])
          .meta({
            description:
              "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
            examples: ['hmac'],
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the webhook endpoint.', examples: ['EC2-production'] })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
            examples: [['invoice.voided', 'customer.created']],
          })
          .exactOptional(),
      }),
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
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
