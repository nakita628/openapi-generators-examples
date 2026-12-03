import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(WebhookWithCursorSchema))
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
    z.object({
      ownerId: z
        .string()
        .meta({
          description:
            'The ID of the owner (team or personal user) whose resources should be returned',
        }),
      url: z.string(),
      name: z.string(),
      enabled: z.boolean(),
      eventFilter: z
        .array(
          z.lazy(
            () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
          ),
        )
        .meta({
          description:
            'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
        }),
    }),
  )
  .output(
    z.object({
      id: Paths1webhooks1WebhookIdParameters0Schema,
      url: z.string(),
      name: z.string(),
      secret: z.string(),
      enabled: z.boolean(),
      eventFilter: z.lazy(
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
    z.object({
      webhookId: z
        .string()
        .regex(/^whk-[0-9a-z]{20}$/)
        .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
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
    z.object({
      webhookId: z
        .string()
        .regex(/^whk-[0-9a-z]{20}$/)
        .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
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
    z.object({
      webhookId: z
        .string()
        .regex(/^whk-[0-9a-z]{20}$/)
        .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      name: z.string().exactOptional(),
      url: z.string().exactOptional(),
      enabled: z.boolean().exactOptional(),
      eventFilter: z
        .lazy(() => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter)
        .exactOptional(),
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
    z.object({
      sentBefore: z.iso.datetime({ offset: true }).exactOptional(),
      sentAfter: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(z.array(WebhookEventWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
