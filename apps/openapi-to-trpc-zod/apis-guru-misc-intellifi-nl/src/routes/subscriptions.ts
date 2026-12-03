import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        topic_filter: z.string().exactOptional(),
        description: z.string().exactOptional(),
        database_hold_time_h: z.int().exactOptional(),
        populate_events: z.boolean().exactOptional(),
        verify_target_certificate: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(SubscriptionSchema).exactOptional() }),
      ),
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
    .input(z.object({ id: z.string() }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdEvents: t.procedure
    .input(
      z.object({
        id: IdReadOnlySchema,
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
