import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  GetWebhookResponseSchema,
  ListWebhookDeliveryLogsResponseSchema,
  ListWebhooksResponseSchema,
  WebhookEventCallbackSchema,
} from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
    description:
      'Retrieve a list of configured webhooks. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered oldest first to\nnewest last.\n',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ListWebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Create webhook',
    description:
      'Create a new webhook with a given URL. The URL will receive webhook\nevents as JSON-encoded `POST` requests. The URL must respond with a HTTP\n`200` status on success.\n\nThere is currently a limit of 10 webhooks at any given time. Once this\nlimit is reached, existing webhooks will need to be deleted before new\nwebhooks can be created.\n\nEvent delivery is retried with exponential backoff if the URL is\nunreachable or it does not respond with a `200` status. The response\nincludes a `secretKey` attribute, which is used to sign requests sent to\nthe webhook URL. It will not be returned from any other endpoints within\nthe Up API. If the `secretKey` is lost, simply create a new webhook with\nthe same URL, capture its `secretKey` and then delete the original\nwebhook. See [Handling webhook events](#callback_post_webhookURL) for\ndetails on how to process webhook events.\n\nIt is probably a good idea to test the webhook by\n[sending it a `PING` event](#post_webhooks_webhookId_ping) after creating\nit.\n',
    successStatus: 201,
  })
  .input(CreateWebhookRequestSchema)
  .output(CreateWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksId = os
  .route({
    method: 'GET',
    path: '/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Retrieve webhook',
    description: 'Retrieve a specific webhook by providing its unique identifier.\n',
    successDescription: 'Successful Response',
  })
  .input(v.object({ id: v.string() }))
  .output(GetWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete webhook',
    description:
      'Delete a specific webhook by providing its unique identifier. Once\ndeleted, webhook events will no longer be sent to the configured URL.\n',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookIdLogs = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhookId}/logs',
    tags: ['Webhooks'],
    summary: 'List webhook logs',
    description:
      'Retrieve a list of delivery logs for a webhook by providing its unique\nidentifier. This is useful for analysis and debugging purposes. The\nreturned list is [paginated](#pagination) and can be scrolled by\nfollowing the `next` and `prev` links where present. Results are ordered\nnewest first to oldest last. Logs may be automatically purged after a\nperiod of time.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      webhookId: v.string(),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ListWebhookDeliveryLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookIdPing = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhookId}/ping',
    tags: ['Webhooks'],
    summary: 'Ping webhook',
    description:
      'Send a `PING` event to a webhook by providing its unique identifier.\nThis is useful for testing and debugging purposes. The event is delivered\nasynchronously and its data is returned in the response to this request.\n',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(v.object({ webhookId: v.string() }))
  .output(WebhookEventCallbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
