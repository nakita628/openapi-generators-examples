import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(WebhookWithCursorSchema).array())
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
    type({
      ownerId: type('string').describe(
        'The ID of the owner (team or personal user) whose resources should be returned',
      ),
      url: 'string',
      name: 'string',
      enabled: 'boolean',
      eventFilter: type(
        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
      )
        .array()
        .describe(
          'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
        ),
    }),
  )
  .output(
    type({
      id: Paths1webhooks1WebhookIdParameters0Schema,
      url: 'string',
      name: 'string',
      secret: 'string',
      enabled: 'boolean',
      eventFilter: Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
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
  .input(type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) }))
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
  .input(type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) }))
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
    type({
      webhookId: type('string').and(/^whk-[0-9a-z]{20}$/),
      'name?': type('string'),
      'url?': type('string'),
      'enabled?': type('boolean'),
      'eventFilter?':
        Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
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
    type({
      'sentBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sentAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'cursor?': type('string'),
    }),
  )
  .output(type(WebhookEventWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
