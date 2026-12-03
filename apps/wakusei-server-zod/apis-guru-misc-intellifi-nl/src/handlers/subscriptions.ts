import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      topic_filter: z.string().exactOptional(),
      description: z.string().exactOptional(),
      database_hold_time_h: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      populate_events: z.stringbool().exactOptional(),
      verify_target_certificate: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(SubscriptionSchema).exactOptional() }),
    ),
  )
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      custom: CustomSchema.exactOptional(),
      database_hold_time_h: z
        .int()
        .meta({
          description:
            'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
          examples: [2],
        })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({
          description: 'Additional field to add some notes about this subscription.',
          examples: ['Item events'],
        })
        .exactOptional(),
      events_url: UrlSchema.exactOptional(),
      populate_events: z
        .boolean()
        .meta({
          description:
            'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
        })
        .exactOptional(),
      target_delivery_last_failure: z
        .object({})
        .meta({
          description:
            'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
          readOnly: true,
        })
        .exactOptional(),
      target_delivery_status: z
        .object({})
        .meta({
          description:
            'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
          readOnly: true,
        })
        .exactOptional(),
      target_retry: z
        .boolean()
        .meta({
          description:
            'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
        })
        .exactOptional(),
      target_url: z
        .string()
        .meta({
          description:
            "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
        })
        .exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      topic_filter: z
        .string()
        .meta({
          description:
            'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
          examples: ['items/#'],
        })
        .exactOptional(),
      url: UrlSchema.exactOptional(),
      verify_target_certificate: z
        .boolean()
        .meta({
          description:
            'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
        })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      'topic.resource_type': EventTopicResourceTypeSchema.exactOptional(),
      'topic.action': EventTopicActionSchema.exactOptional(),
      'topic.resource': IdReadOnlySchema.exactOptional(),
      time_event: TimeExpireSchema.exactOptional(),
      time_expire: TimeExpireSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(EventSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
