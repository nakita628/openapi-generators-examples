import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609AssociationsMarketingEventIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          marketingEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          inputs: Schema.Array(MarketingEventSubscriberSchema).annotate({
            description: 'List of HubSpot contacts to subscribe to the marketing event',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSubscriberVidResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          inputs: Schema.Array(MarketingEventEmailSubscriberSchema).annotate({
            description: 'List of marketing event details to create or update',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSubscriberEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609BatchArchive: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputMarketingEventPublicObjectIdDeleteRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609BatchUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputMarketingEventPublicUpdateRequestFullV2Schema))
    .output(Schema.toStandardSchemaV1(BatchResponseMarketingEventPublicDefaultResponseV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609Events: t.procedure
    .input(Schema.toStandardSchemaV1(MarketingEventCreateRequestParamsSchema))
    .output(Schema.toStandardSchemaV1(MarketingEventDefaultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputMarketingEventExternalUniqueIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609EventsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseSearchPublicResponseWrapperNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsUpsert: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputMarketingEventCreateRequestParamsSchema))
    .output(Schema.toStandardSchemaV1(BatchResponseMarketingEventPublicDefaultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingEventPublicReadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          customProperties: Schema.Array(PropertyValueSchema).annotate({
            description:
              "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
            jsonSchemaExamples: [null],
          }),
          endDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end date and time of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
          eventCancelled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the marketing event has been cancelled.  Defaults to `false`',
              jsonSchemaExamples: [null],
            }),
          ),
          eventCompleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the marketing event has been completed.  Defaults to `false`',
              jsonSchemaExamples: [null],
            }),
          ),
          eventDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
          eventName: Schema.String.annotate({
            description: 'The name of the marketing event.',
            jsonSchemaExamples: [null],
          }),
          eventOrganizer: Schema.String.annotate({
            description: 'The name of the organizer of the marketing event.',
            jsonSchemaExamples: [null],
          }),
          eventType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
              jsonSchemaExamples: [null],
            }),
          ),
          eventUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A URL in the external event application where the marketing event can be managed.',
              jsonSchemaExamples: [null],
            }),
          ),
          externalAccountId: Schema.String.annotate({
            description:
              'The accountId that is associated with this marketing event in the external event application.',
            jsonSchemaExamples: [null],
          }),
          startDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start date and time of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingEventPublicDefaultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609EventsExternalEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          customProperties: Schema.Array(PropertyValueSchema).annotate({
            description:
              "A list of PropertyValues. These can be whatever kind of property names and values you want. However, they must already exist on the HubSpot account's definition of the MarketingEvent Object. If they don't they will be filtered out and not set.\nIn order to do this you'll need to create a new PropertyGroup on the HubSpot account's MarketingEvent object for your specific app and create the Custom Property you want to track on that HubSpot account. Do not create any new default properties on the MarketingEvent object as that will apply to all HubSpot accounts.\n",
            jsonSchemaExamples: [null],
          }),
          endDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end date and time of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
          eventCancelled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the marketing event has been cancelled. Defaults to `false`',
              jsonSchemaExamples: [null],
            }),
          ),
          eventCompleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the marketing event has been completed. Defaults to `false`',
              jsonSchemaExamples: [null],
            }),
          ),
          eventDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
          eventName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
          eventOrganizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the organizer of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
          eventType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Describes what type of event this is.  For example: `WEBINAR`, `CONFERENCE`, `WORKSHOP`',
              jsonSchemaExamples: [null],
            }),
          ),
          eventUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A URL in the external event application where the marketing event can be managed.',
              jsonSchemaExamples: [null],
            }),
          ),
          startDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start date and time of the marketing event.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingEventPublicDefaultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingEventDefaultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          endDateTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The end date and time of the marketing event in ISO 8601 format',
            jsonSchemaExamples: [null],
          }),
          startDateTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The start date and time of the marketing event in ISO 8601 format',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingEventDefaultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(MarketingEventEmailSubscriberSchema).annotate({
            description: 'List of marketing event details to create or update',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(MarketingEventSubscriberSchema).annotate({
            description: 'List of HubSpot contacts to subscribe to the marketing event',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactIdentifier: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttendanceCountersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            externalAccountId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
            after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
            contactIdentifier: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [null] }),
            ),
            limit: Schema.Number.check(Schema.isInt32())
              .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
              .annotate({ jsonSchemaExamples: [null] }),
            state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketingEventId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttendanceCountersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketingEventId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          contactIdentifier: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventDetailSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          eventDetailsUrl: Schema.String.annotate({
            description:
              'The url that will be used to fetch marketing event details by id. Must contain a `%s` character sequence that will be substituted with the event id. For example: `https://my.event.app/events/%s`',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventDetailSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ExternalEventIdIdentifiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ externalEventId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingMarketingEvents202609ObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingEventPublicReadResponseV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingMarketingEvents202609ObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingMarketingEvents202609ObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          customProperties: Schema.Array(PropertyValueSchema).annotate({
            description: 'An array of custom properties associated with the event.',
            jsonSchemaExamples: [null],
          }),
          endDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end date and time of the marketing event',
              jsonSchemaExamples: [null],
            }),
          ),
          eventCancelled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the marketing event has been cancelled',
              jsonSchemaExamples: [null],
            }),
          ),
          eventDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the marketing event',
              jsonSchemaExamples: [null],
            }),
          ),
          eventName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the marketing event',
              jsonSchemaExamples: [null],
            }),
          ),
          eventOrganizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the organizer of the marketing event',
              jsonSchemaExamples: [null],
            }),
          ),
          eventType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the marketing event',
              jsonSchemaExamples: [null],
            }),
          ),
          eventUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A URL in the external event application where the marketing event can be managed',
              jsonSchemaExamples: [null],
            }),
          ),
          startDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start date and time of the marketing event',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingEventPublicDefaultResponseV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(MarketingEventSubscriberSchema).annotate({
            description: 'List of HubSpot contacts to subscribe to the marketing event',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSubscriberVidResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          subscriberState: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(MarketingEventEmailSubscriberSchema).annotate({
            description: 'List of marketing event details to create or update',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSubscriberEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
