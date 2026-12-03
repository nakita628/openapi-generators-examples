import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AttendanceCountersSchema,
  BatchInputMarketingEventCreateRequestParamsSchema,
  BatchInputMarketingEventExternalUniqueIdentifierSchema,
  BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
  BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
  BatchResponseMarketingEventPublicDefaultResponseSchema,
  BatchResponseMarketingEventPublicDefaultResponseV2Schema,
  BatchResponseSubscriberEmailResponseSchema,
  BatchResponseSubscriberVidResponseSchema,
  CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
  CollectionResponseSearchPublicResponseWrapperNoPagingSchema,
  CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
  CollectionResponseWithTotalParticipationBreakdownSchema,
  CollectionResponseWithTotalPublicListSchema,
  EventDetailSettingsSchema,
  MarketingEventCreateRequestParamsSchema,
  MarketingEventDefaultResponseSchema,
  MarketingEventEmailSubscriberSchema,
  MarketingEventPublicDefaultResponseSchema,
  MarketingEventPublicDefaultResponseV2Schema,
  MarketingEventPublicReadResponseSchema,
  MarketingEventPublicReadResponseV2Schema,
  MarketingEventSubscriberSchema,
  PropertyValueSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  getMarketingMarketingEvents202609: t.procedure
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists: t.procedure
    .input(
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(CollectionResponseWithTotalPublicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(
        v.object({
          externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(
        v.object({
          externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609AssociationsMarketingEventIdLists: t.procedure
    .input(v.object({ marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(CollectionResponseWithTotalPublicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreate: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        inputs: v.pipe(
          v.array(MarketingEventSubscriberSchema),
          v.description('List of HubSpot contacts to subscribe to the marketing event'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSubscriberVidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreate: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        inputs: v.pipe(
          v.array(MarketingEventEmailSubscriberSchema),
          v.description('List of marketing event details to create or update'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSubscriberEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609BatchArchive: t.procedure
    .input(BatchInputMarketingEventPublicObjectIdDeleteRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609BatchUpdate: t.procedure
    .input(BatchInputMarketingEventPublicUpdateRequestFullV2Schema)
    .output(BatchResponseMarketingEventPublicDefaultResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609Events: t.procedure
    .input(MarketingEventCreateRequestParamsSchema)
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsDelete: t.procedure
    .input(BatchInputMarketingEventExternalUniqueIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609EventsSearch: t.procedure
    .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(CollectionResponseSearchPublicResponseWrapperNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsUpsert: t.procedure
    .input(BatchInputMarketingEventCreateRequestParamsSchema)
    .output(BatchResponseMarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(MarketingEventPublicReadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        customProperties: v.pipe(
          v.array(PropertyValueSchema),
          v.description(
            "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
          ),
          v.metadata({ examples: [null] }),
        ),
        endDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end date and time of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventCancelled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the marketing event has been cancelled.  Defaults to `false`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventCompleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the marketing event has been completed.  Defaults to `false`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventName: v.pipe(
          v.string(),
          v.description('The name of the marketing event.'),
          v.metadata({ examples: [null] }),
        ),
        eventOrganizer: v.pipe(
          v.string(),
          v.description('The name of the organizer of the marketing event.'),
          v.metadata({ examples: [null] }),
        ),
        eventType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A URL in the external event application where the marketing event can be managed.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        externalAccountId: v.pipe(
          v.string(),
          v.description(
            'The accountId that is associated with this marketing event in the external event application.',
          ),
          v.metadata({ examples: [null] }),
        ),
        startDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start date and time of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(MarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        customProperties: v.pipe(
          v.array(PropertyValueSchema),
          v.description(
            "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
          ),
          v.metadata({ examples: [null] }),
        ),
        endDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end date and time of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventCancelled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the marketing event has been cancelled. Defaults to `false`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventCompleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the marketing event has been completed. Defaults to `false`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventOrganizer: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the organizer of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A URL in the external event application where the marketing event can be managed.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        startDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start date and time of the marketing event.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(MarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdCancel: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdComplete: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        endDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end date and time of the marketing event in ISO 8601 format'),
          v.metadata({ examples: [null] }),
        ),
        startDateTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start date and time of the marketing event in ISO 8601 format'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsert: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(MarketingEventEmailSubscriberSchema),
          v.description('List of marketing event details to create or update'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsert: t.procedure
    .input(
      v.object({
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(MarketingEventSubscriberSchema),
          v.description('List of HubSpot contacts to subscribe to the marketing event'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown: t.procedure
    .input(
      v.object({
        contactIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponseWithTotalParticipationBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId: t.procedure
    .input(
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(AttendanceCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown:
    t.procedure
      .input(
        v.object({
          externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          limit: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              10,
            ),
            v.metadata({ examples: [null] }),
          ),
          state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        }),
      )
      .output(CollectionResponseWithTotalParticipationBreakdownSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventId: t.procedure
    .input(
      v.object({
        marketingEventId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(AttendanceCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown: t.procedure
    .input(
      v.object({
        marketingEventId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponseWithTotalParticipationBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(EventDetailSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        eventDetailsUrl: v.pipe(
          v.string(),
          v.description(
            'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(EventDetailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ExternalEventIdIdentifiers: t.procedure
    .input(v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ObjectId: t.procedure
    .input(v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(MarketingEventPublicReadResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609ObjectId: t.procedure
    .input(v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609ObjectId: t.procedure
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        customProperties: v.pipe(
          v.array(PropertyValueSchema),
          v.description('An array of custom properties associated with the event.'),
          v.metadata({ examples: [null] }),
        ),
        endDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end date and time of the marketing event'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventCancelled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the marketing event has been cancelled'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the marketing event'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the marketing event'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventOrganizer: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the organizer of the marketing event'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of the marketing event'),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A URL in the external event application where the marketing event can be managed',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        startDateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start date and time of the marketing event'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(MarketingEventPublicDefaultResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreate: t.procedure
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(MarketingEventSubscriberSchema),
          v.description('List of HubSpot contacts to subscribe to the marketing event'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSubscriberVidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreate: t.procedure
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        subscriberState: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(MarketingEventEmailSubscriberSchema),
          v.description('List of marketing event details to create or update'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSubscriberEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
