import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        populate: v.optional(v.string()),
        results_only: v.optional(v.boolean(), false),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(v.number()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        topic_filter: v.optional(v.string()),
        description: v.optional(v.string()),
        database_hold_time_h: v.optional(v.pipe(v.number(), v.integer())),
        populate_events: v.optional(v.boolean()),
        verify_target_certificate: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(SubscriptionSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(SubscriptionSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        custom: v.optional(CustomSchema),
        database_hold_time_h: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Additional field to add some notes about this subscription.'),
            v.metadata({ examples: ['Item events'] }),
          ),
        ),
        events_url: v.optional(UrlSchema),
        populate_events: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
            ),
          ),
        ),
        target_delivery_last_failure: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        target_delivery_status: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        target_retry: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
            ),
          ),
        ),
        target_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
            ),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        topic_filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
            ),
            v.metadata({ examples: ['items/#'] }),
          ),
        ),
        url: v.optional(UrlSchema),
        verify_target_certificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
            ),
          ),
        ),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdEvents: t.procedure
    .input(
      v.object({
        id: IdReadOnlySchema,
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        populate: v.optional(v.string()),
        results_only: v.optional(v.boolean(), false),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(v.number()),
        time_created: v.optional(TimeCreatedSchema),
        'topic.resource_type': v.optional(EventTopicResourceTypeSchema),
        'topic.action': v.optional(EventTopicActionSchema),
        'topic.resource': v.optional(IdReadOnlySchema),
        time_event: v.optional(TimeExpireSchema),
        time_expire: v.optional(TimeExpireSchema),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(EventSchema) }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
