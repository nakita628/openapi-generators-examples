import { os } from '@orpc/server'
import * as v from 'valibot'
import { WebhookEndpointSchema } from '../components'

export const postWebhookEndpointsWebhookEndpointIdDelete = os
  .route({
    method: 'POST',
    path: '/webhook_endpoints/{webhook-endpoint-id}/delete',
    tags: ['webhook_endpoints'],
    summary: 'Delete a webhook endpoint',
    description:
      'Deletes a webhook endpoint using its unique identifier. Use this API to remove obsolete or inactive webhook endpoints from your Chargebee site. Deleting an endpoint ensures it no longer receives event notifications.\n',
  })
  .input(v.object({ 'webhook-endpoint-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        webhook_endpoint: v.pipe(
          WebhookEndpointSchema,
          v.description(
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookEndpointsWebhookEndpointId = os
  .route({
    method: 'GET',
    path: '/webhook_endpoints/{webhook-endpoint-id}',
    tags: ['webhook_endpoints'],
    summary: 'Retrieve a webhook endpoint',
    description:
      "Retrieves the details of a specific webhook endpoint using its unique identifier. Use this API to inspect an endpoint's configuration, such as the target URL, subscribed events, and authentication settings.\n",
  })
  .input(v.object({ 'webhook-endpoint-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        webhook_endpoint: v.pipe(
          WebhookEndpointSchema,
          v.description(
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookEndpointsWebhookEndpointId = os
  .route({
    method: 'POST',
    path: '/webhook_endpoints/{webhook-endpoint-id}',
    tags: ['webhook_endpoints'],
    summary: 'Update webhook endpoint',
    description:
      'Updates the configuration of an existing webhook endpoint using its unique identifier. You can use this API to change properties such as the name, URL, subscribed events, authentication credentials, or API version. This is useful when rotating endpoints, updating destination URLs, or modifying which events your system listens to.\n',
  })
  .input(v.object({ 'webhook-endpoint-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        webhook_endpoint: v.pipe(
          WebhookEndpointSchema,
          v.description(
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookEndpoints = os
  .route({
    method: 'GET',
    path: '/webhook_endpoints',
    tags: ['webhook_endpoints'],
    summary: 'List webhook endpoints',
    description:
      "Retrieves all webhook endpoints configured on your Chargebee site. The response includes each endpoint's ID, name, and target URL. Use this API to view, audit, or manage the list of webhook endpoints currently active or configured in your site.\n",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                webhook_endpoint: v.pipe(
                  WebhookEndpointSchema,
                  v.description('Resource object representing webhook_endpoint'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookEndpoints = os
  .route({
    method: 'POST',
    path: '/webhook_endpoints',
    tags: ['webhook_endpoints'],
    summary: 'Create a webhook endpoint',
    description: 'Create a new webhook API endpoint on your Chargebee Site.\n',
  })
  .output(
    v.pipe(
      v.object({
        webhook_endpoint: v.pipe(
          WebhookEndpointSchema,
          v.description(
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
