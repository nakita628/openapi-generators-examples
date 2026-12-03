import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists: t.procedure
    .input(
      z.object({
        externalAccountId: z.string().meta({ examples: [null] }),
        externalEventId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponseWithTotalPublicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(
        z.object({
          externalAccountId: z.string().meta({ examples: [null] }),
          externalEventId: z.string().meta({ examples: [null] }),
          listId: z.string().meta({ examples: [null] }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(
        z.object({
          externalAccountId: z.string().meta({ examples: [null] }),
          externalEventId: z.string().meta({ examples: [null] }),
          listId: z.string().meta({ examples: [null] }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609AssociationsMarketingEventIdLists: t.procedure
    .input(z.object({ marketingEventId: z.string().meta({ examples: [null] }) }))
    .output(CollectionResponseWithTotalPublicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        marketingEventId: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(
      z.object({
        listId: z.string().meta({ examples: [null] }),
        marketingEventId: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreate: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
        externalAccountId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(MarketingEventSubscriberSchema)
          .meta({
            description: 'List of HubSpot contacts to subscribe to the marketing event',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSubscriberVidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreate: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
        externalAccountId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(MarketingEventEmailSubscriberSchema)
          .meta({
            description: 'List of marketing event details to create or update',
            examples: [null],
          }),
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
    .input(z.object({ q: z.string().meta({ examples: [null] }) }))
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
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        externalAccountId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(MarketingEventPublicReadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        customProperties: z
          .array(PropertyValueSchema)
          .meta({
            description:
              "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
            examples: [null],
          }),
        endDateTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end date and time of the marketing event.', examples: [null] })
          .exactOptional(),
        eventCancelled: z
          .boolean()
          .meta({
            description:
              'Indicates if the marketing event has been cancelled.  Defaults to `false`',
            examples: [null],
          })
          .exactOptional(),
        eventCompleted: z
          .boolean()
          .meta({
            description:
              'Indicates if the marketing event has been completed.  Defaults to `false`',
            examples: [null],
          })
          .exactOptional(),
        eventDescription: z
          .string()
          .meta({ description: 'The description of the marketing event.', examples: [null] })
          .exactOptional(),
        eventName: z
          .string()
          .meta({ description: 'The name of the marketing event.', examples: [null] }),
        eventOrganizer: z
          .string()
          .meta({
            description: 'The name of the organizer of the marketing event.',
            examples: [null],
          }),
        eventType: z
          .string()
          .meta({
            description:
              'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
            examples: [null],
          })
          .exactOptional(),
        eventUrl: z
          .string()
          .meta({
            description:
              'A URL in the external event application where the marketing event can be managed.',
            examples: [null],
          })
          .exactOptional(),
        externalAccountId: z
          .string()
          .meta({
            description:
              'The accountId that is associated with this marketing event in the external event application.',
            examples: [null],
          }),
        startDateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The start date and time of the marketing event.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(MarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        externalAccountId: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        externalAccountId: z.string().meta({ examples: [null] }),
        customProperties: z
          .array(PropertyValueSchema)
          .meta({
            description:
              "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
            examples: [null],
          }),
        endDateTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end date and time of the marketing event.', examples: [null] })
          .exactOptional(),
        eventCancelled: z
          .boolean()
          .meta({
            description: 'Indicates if the marketing event has been cancelled. Defaults to `false`',
            examples: [null],
          })
          .exactOptional(),
        eventCompleted: z
          .boolean()
          .meta({
            description: 'Indicates if the marketing event has been completed. Defaults to `false`',
            examples: [null],
          })
          .exactOptional(),
        eventDescription: z
          .string()
          .meta({ description: 'The description of the marketing event.', examples: [null] })
          .exactOptional(),
        eventName: z
          .string()
          .meta({ description: 'The name of the marketing event.', examples: [null] })
          .exactOptional(),
        eventOrganizer: z
          .string()
          .meta({
            description: 'The name of the organizer of the marketing event.',
            examples: [null],
          })
          .exactOptional(),
        eventType: z
          .string()
          .meta({
            description:
              'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
            examples: [null],
          })
          .exactOptional(),
        eventUrl: z
          .string()
          .meta({
            description:
              'A URL in the external event application where the marketing event can be managed.',
            examples: [null],
          })
          .exactOptional(),
        startDateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The start date and time of the marketing event.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(MarketingEventPublicDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdCancel: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        externalAccountId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdComplete: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        externalAccountId: z.string().meta({ examples: [null] }),
        endDateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The end date and time of the marketing event in ISO 8601 format',
            examples: [null],
          }),
        startDateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The start date and time of the marketing event in ISO 8601 format',
            examples: [null],
          }),
      }),
    )
    .output(MarketingEventDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsert: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
        externalAccountId: z.string().meta({ examples: [null] }),
        inputs: z
          .array(MarketingEventEmailSubscriberSchema)
          .meta({
            description: 'List of marketing event details to create or update',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsert: t.procedure
    .input(
      z.object({
        externalEventId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
        externalAccountId: z.string().meta({ examples: [null] }),
        inputs: z
          .array(MarketingEventSubscriberSchema)
          .meta({
            description: 'List of HubSpot contacts to subscribe to the marketing event',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown: t.procedure
    .input(
      z.object({
        contactIdentifier: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        state: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalParticipationBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId: t.procedure
    .input(
      z.object({
        externalAccountId: z.string().meta({ examples: [null] }),
        externalEventId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(AttendanceCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown:
    t.procedure
      .input(
        z.object({
          externalAccountId: z.string().meta({ examples: [null] }),
          externalEventId: z.string().meta({ examples: [null] }),
          after: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          contactIdentifier: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          limit: z
            .int32()
            .default(10)
            .meta({ examples: [null] })
            .exactOptional(),
          state: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        }),
      )
      .output(CollectionResponseWithTotalParticipationBreakdownSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventId: t.procedure
    .input(
      z.object({
        marketingEventId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(AttendanceCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown: t.procedure
    .input(
      z.object({
        marketingEventId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        contactIdentifier: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        state: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalParticipationBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(EventDetailSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        eventDetailsUrl: z
          .string()
          .meta({
            description:
              'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
            examples: [null],
          }),
      }),
    )
    .output(EventDetailSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ExternalEventIdIdentifiers: t.procedure
    .input(z.object({ externalEventId: z.string().meta({ examples: [null] }) }))
    .output(CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ObjectId: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .output(MarketingEventPublicReadResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609ObjectId: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609ObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        customProperties: z
          .array(PropertyValueSchema)
          .meta({
            description: 'An array of custom properties associated with the event.',
            examples: [null],
          }),
        endDateTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end date and time of the marketing event', examples: [null] })
          .exactOptional(),
        eventCancelled: z
          .boolean()
          .meta({
            description: 'Indicates if the marketing event has been cancelled',
            examples: [null],
          })
          .exactOptional(),
        eventDescription: z
          .string()
          .meta({ description: 'The description of the marketing event', examples: [null] })
          .exactOptional(),
        eventName: z
          .string()
          .meta({ description: 'The name of the marketing event', examples: [null] })
          .exactOptional(),
        eventOrganizer: z
          .string()
          .meta({
            description: 'The name of the organizer of the marketing event',
            examples: [null],
          })
          .exactOptional(),
        eventType: z
          .string()
          .meta({ description: 'The type of the marketing event', examples: [null] })
          .exactOptional(),
        eventUrl: z
          .string()
          .meta({
            description:
              'A URL in the external event application where the marketing event can be managed',
            examples: [null],
          })
          .exactOptional(),
        startDateTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start date and time of the marketing event', examples: [null] })
          .exactOptional(),
      }),
    )
    .output(MarketingEventPublicDefaultResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreate: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
        inputs: z
          .array(MarketingEventSubscriberSchema)
          .meta({
            description: 'List of HubSpot contacts to subscribe to the marketing event',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSubscriberVidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreate: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        subscriberState: z.string().meta({ examples: [null] }),
        inputs: z
          .array(MarketingEventEmailSubscriberSchema)
          .meta({
            description: 'List of marketing event details to create or update',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSubscriberEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
