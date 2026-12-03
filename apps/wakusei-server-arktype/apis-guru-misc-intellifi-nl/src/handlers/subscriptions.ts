import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CustomSchema,
  EventSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SubscriptionSchema,
  TimeCreatedSchema,
  TimeExpireSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['subscriptions'],
    summary: 'Get all subscriptions',
    successDescription: 'A JSON object containing a list of subscriptions',
  })
  .input(
    type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'id_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': type('string'),
      'results_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'select?': type('string'),
      'sort?': type('string'),
      'until?': type('string'),
      'until_id?': type('string'),
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'topic_filter?': type('string'),
      'description?': type('string'),
      'database_hold_time_h?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'verify_target_certificate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(SubscriptionSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptions = os
  .route({
    method: 'POST',
    path: '/subscriptions',
    tags: ['subscriptions'],
    summary: 'Create subscription',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(SubscriptionSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Get subscription',
    successDescription: 'A JSON object containing the subscription',
  })
  .input(type({ id: type('string') }))
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsId = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Update existing subscription',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    type({
      id: type('string'),
      'custom?': CustomSchema,
      'database_hold_time_h?': type('number.integer').describe(
        'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
      ),
      'description?': type('string | null').describe(
        'Additional field to add some notes about this subscription.',
      ),
      'events_url?': UrlSchema,
      'populate_events?': type('boolean').describe(
        'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
      ),
      'target_delivery_last_failure?': type({}).describe(
        'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
      ),
      'target_delivery_status?': type({}).describe(
        'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
      ),
      'target_retry?': type('boolean').describe(
        'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
      ),
      'target_url?': type('string').describe(
        "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
      ),
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'topic_filter?': type('string').describe(
        'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
      ),
      'url?': UrlSchema,
      'verify_target_certificate?': type('boolean').describe(
        'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
      ),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Delete subscription',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(type({ id: type('string') }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsIdEvents = os
  .route({
    method: 'GET',
    path: '/subscriptions/{id}/events',
    tags: ['subscriptions'],
    summary: 'Get subscription events',
    successDescription: 'A JSON object containing the events for a specific subscription',
  })
  .input(
    type({
      id: type('string'),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'id_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': type('string'),
      'results_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'select?': type('string'),
      'sort?': type('string'),
      'until?': type('string'),
      'until_id?': type('string'),
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'time_created?': TimeCreatedSchema,
      'topic.resource_type?': EventTopicResourceTypeSchema,
      'topic.action?': EventTopicActionSchema,
      'topic.resource?': IdReadOnlySchema,
      'time_event?': TimeExpireSchema,
      'time_expire?': TimeExpireSchema,
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(EventSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
