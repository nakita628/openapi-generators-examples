import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SandboxEventSchema,
  WebhookCreateSchema,
  WebhookCreationSchema,
  WebhookDeliveriesListPayloadSchema,
  WebhookDeliveryStatsSchema,
  WebhookDetailSchema,
} from '../components'

export const getEventsSandboxesSandboxID = os
  .route({
    method: 'GET',
    path: '/events/sandboxes/{sandboxID}',
    tags: ['events'],
    description: 'Get sandbox events',
    successDescription: 'Successfully returned the sandbox events',
  })
  .input(
    type({
      sandboxID: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'orderAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(SandboxEventSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsSandboxes = os
  .route({
    method: 'GET',
    path: '/events/sandboxes',
    tags: ['events'],
    description: 'Get all sandbox events for the team associated with the API key',
    successDescription: 'Successfully returned the sandbox events',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'orderAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(SandboxEventSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooks = os
  .route({
    method: 'GET',
    path: '/events/webhooks',
    tags: ['webhooks'],
    description: 'List registered webhooks.',
    successDescription: 'List of registered webhooks.',
  })
  .output(type(WebhookDetailSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsWebhooks = os
  .route({
    method: 'POST',
    path: '/events/webhooks',
    tags: ['webhooks'],
    description: 'Register events webhook.',
    successStatus: 201,
    successDescription: 'Successfully created webhook.',
  })
  .input(WebhookCreateSchema)
  .output(WebhookCreationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooksWebhookID = os
  .route({
    method: 'GET',
    path: '/events/webhooks/{webhookID}',
    tags: ['webhooks'],
    description: 'Get a registered webhook.',
    successDescription: 'Successfully returned the webhook configuration.',
  })
  .input(type({ webhookID: type('string.uuid') }))
  .output(WebhookDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsWebhooksWebhookID = os
  .route({
    method: 'DELETE',
    path: '/events/webhooks/{webhookID}',
    tags: ['webhooks'],
    description: 'Delete a registered webhook.',
    successDescription: 'Successfully deleted webhook.',
  })
  .input(type({ webhookID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsWebhooksWebhookID = os
  .route({
    method: 'PATCH',
    path: '/events/webhooks/{webhookID}',
    tags: ['webhooks'],
    description: 'Update a registered webhook configuration.',
    successDescription: 'Successfully updated webhook.',
  })
  .input(
    type({
      webhookID: type('string.uuid'),
      'enabled?': type('boolean'),
      'name?': type('string').describe('Webhook user friendly name'),
      'url?': type('string.url'),
      'events?': type('string[]'),
      'signatureSecret?': type('string').describe('Secret used to sign the webhook payloads'),
    }),
  )
  .output(WebhookDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooksWebhookIDDeliveries = os
  .route({
    method: 'GET',
    path: '/events/webhooks/{webhookID}/deliveries',
    tags: ['webhooks'],
    description: 'List webhook delivery attempts.',
    successDescription: 'List of webhook delivery attempts grouped by event.',
  })
  .input(
    type({
      webhookID: type('string.uuid'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'orderAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'deliveryStatus?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'success' | 'failed'").array(),
        ),
      ),
      'eventType?': type('unknown').pipe(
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
  .output(WebhookDeliveriesListPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooksWebhookIDStats = os
  .route({
    method: 'GET',
    path: '/events/webhooks/{webhookID}/stats',
    tags: ['webhooks'],
    description: 'Get webhook delivery aggregate stats.',
    successDescription: 'Webhook delivery stats.',
  })
  .input(
    type({
      webhookID: type('string.uuid'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(WebhookDeliveryStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
