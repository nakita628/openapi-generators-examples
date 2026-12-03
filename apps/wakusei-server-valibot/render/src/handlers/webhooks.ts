import { os } from '@orpc/server'
import * as v from 'valibot'
import { WebhookEventWithCursorSchema, WebhookWithCursorSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
    description: 'List webhooks',
    successDescription: 'Success',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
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
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(WebhookWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a webhook',
    description: 'Create a new webhook.\n',
    successStatus: 201,
  })
  .input(
    v.object({
      ownerId: v.pipe(
        v.string(),
        v.description(
          'The ID of the owner (team or personal user) whose resources should be returned',
        ),
      ),
      url: v.string(),
      name: v.string(),
      enabled: v.boolean(),
      eventFilter: v.pipe(
        v.array(
          v.lazy(
            () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
          ),
        ),
        v.description(
          'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: Paths1webhooks1WebhookIdParameters0Schema,
      url: v.string(),
      name: v.string(),
      secret: v.string(),
      enabled: v.boolean(),
      eventFilter: v.lazy(
        () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Retrieve a webhook',
    description: 'Retrieve the webhook with the provided ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      webhookId: v.pipe(
        v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      ),
    }),
  )
  .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
    description: 'Delete the webhook with the provided ID.\n',
    successStatus: 204,
    successDescription: 'Webhook deleted',
  })
  .input(
    v.object({
      webhookId: v.pipe(
        v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Update a webhook',
    description: 'Update the webhook with the provided ID.\n',
    successDescription: 'Updated',
  })
  .input(
    v.object({
      webhookId: v.pipe(
        v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      ),
      name: v.optional(v.string()),
      url: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      eventFilter: v.optional(
        v.lazy(
          () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
        ),
      ),
    }),
  )
  .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookIdEvents = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhookId}/events',
    tags: ['Webhooks'],
    summary: 'List webhook events',
    description:
      'Retrieve a list of events that have been sent to this webhook, with optional filtering by timestamp.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sentBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      sentAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .output(v.array(WebhookEventWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
