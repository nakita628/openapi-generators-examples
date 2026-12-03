import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ lago_id: type('string.uuid') }))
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
    type({
      lago_id: type('string.uuid'),
      webhook_endpoint: type({
        'webhook_url?': type('string').describe(
          'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
        ),
        'signature_algo?': type("'jwt' | 'hmac' | 'standard_webhooks'").describe(
          "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
        ),
        'name?': type('string | null').describe('The name of the webhook endpoint.'),
        'event_types?': type('string[] | null').describe(
          'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        ),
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
  .input(type({ lago_id: type('string.uuid') }))
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
