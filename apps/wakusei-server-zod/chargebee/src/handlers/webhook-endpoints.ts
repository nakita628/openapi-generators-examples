import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'webhook-endpoint-id': z.string() }))
  .output(
    z
      .object({
        webhook_endpoint: WebhookEndpointSchema.meta({
          description:
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'webhook-endpoint-id': z.string() }))
  .output(
    z
      .object({
        webhook_endpoint: WebhookEndpointSchema.meta({
          description:
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'webhook-endpoint-id': z.string() }))
  .output(
    z
      .object({
        webhook_endpoint: WebhookEndpointSchema.meta({
          description:
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        }),
      })
      .meta({ examples: [null] }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                webhook_endpoint: WebhookEndpointSchema.meta({
                  description: 'Resource object representing webhook_endpoint',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        webhook_endpoint: WebhookEndpointSchema.meta({
          description:
            'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
