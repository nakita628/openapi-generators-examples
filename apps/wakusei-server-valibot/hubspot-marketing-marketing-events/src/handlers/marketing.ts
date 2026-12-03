import { os } from '@orpc/server'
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

export const getMarketingMarketingEvents202609 = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09',
    tags: ['Basic'],
    summary: 'List',
    description:
      'Retrieve a list of marketing events for the specified API version. This endpoint supports pagination to navigate through large sets of data. Use this to access marketing event details in a paginated format.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
    }),
  )
  .output(CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdLists = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists',
    tags: ['List Associations'],
    summary: 'Get lists associated with a marketing event',
    description:
      'Gets lists associated with a marketing event by external account id and external event id',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(CollectionResponseWithTotalPublicListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId =
  os
    .route({
      method: 'PUT',
      path: '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}',
      tags: ['List Associations'],
      summary: 'Associate a list with a marketing event',
      description:
        'Associates a list with a marketing event by external account id, external event id, and ILS list id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListId =
  os
    .route({
      method: 'DELETE',
      path: '/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}',
      tags: ['List Associations'],
      summary: 'Disassociate a list from a marketing event',
      description:
        'Disassociates a list from a marketing event by external account id, external event id, and ILS list id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609AssociationsMarketingEventIdLists = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists',
    tags: ['List Associations'],
    summary: 'Get lists associated with a marketing event',
    description: 'Gets lists associated with a marketing event by marketing event id',
    successDescription: 'successful operation',
  })
  .input(v.object({ marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(CollectionResponseWithTotalPublicListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId = os
  .route({
    method: 'PUT',
    path: '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}',
    tags: ['List Associations'],
    summary: 'Associate a list with a marketing event',
    description: 'Associates a list with a marketing event by marketing event id and ILS list id',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListId = os
  .route({
    method: 'DELETE',
    path: '/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}',
    tags: ['List Associations'],
    summary: 'Disassociate a list from a marketing event',
    description:
      'Disassociates a list from a marketing event by marketing event id and ILS list id',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      marketingEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreate = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/create',
    tags: ['Event Attendees'],
    summary: 'Record Participants by ContactId with Marketing Event External Ids',
    description:
      'Records the participation of multiple HubSpot contacts in a Marketing Event using their HubSpot contact IDs.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreate =
  os
    .route({
      method: 'POST',
      path: '/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/email-create',
      tags: ['Event Attendees'],
      summary: 'Record Participants by Email with Marketing Event External Ids',
      description:
        'Records the participation of multiple HubSpot contacts in a Marketing Event using their email addresses.\n\nIf a contact does not exist, it will be automatically created. The contactProperties field is used exclusively for creating new contacts and will not update properties of existing contacts.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
      successDescription: 'successful operation',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609BatchArchive = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/batch/archive',
    tags: ['Batch'],
    summary: 'Delete Multiple Marketing Events by ObjectId',
    description:
      'Deletes multiple Marketing Events from the portal based on their objectId, if they exist.\n\nResponses:\n204: Returned if all specified Marketing Events were successfully deleted.\n207: Returned if some objectIds did not correspond to any existing Marketing Events.',
    successStatus: 201,
  })
  .input(BatchInputMarketingEventPublicObjectIdDeleteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609BatchUpdate = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/batch/update',
    tags: ['Batch'],
    summary: 'Update Multiple Marketing Events by ObjectId',
    description:
      'Updates multiple Marketing Events on the portal based on their objectId, if they exist.',
    successDescription: 'successful operation',
  })
  .input(BatchInputMarketingEventPublicUpdateRequestFullV2Schema)
  .output(BatchResponseMarketingEventPublicDefaultResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609Events = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/events',
    tags: ['Basic'],
    summary: 'Create a marketing event',
    description: 'Creates a new marketing event in HubSpot',
    successDescription: 'successful operation',
  })
  .input(MarketingEventCreateRequestParamsSchema)
  .output(MarketingEventDefaultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609EventsDelete = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/events/delete',
    tags: ['Batch'],
    summary: 'Delete Multiple Marketing Events by External Ids',
    description:
      'Deletes multiple Marketing Events based on externalAccountId, externalEventId, and appId.\n\nOnly Marketing Events created by the same apps will be deleted; events from other apps cannot be removed by this endpoint. ',
    successStatus: 201,
  })
  .input(BatchInputMarketingEventExternalUniqueIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609EventsSearch = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/events/search',
    tags: ['Identifiers'],
    summary: 'Find App-Specific Marketing Events by External Event Id',
    description:
      'Retrieves Marketing Events where the externalEventId matches the value provided in the request, limited to events created by the app making the request.\n\nMarketing Events created by other apps will not be included in the results.',
    successDescription: 'successful operation',
  })
  .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(CollectionResponseSearchPublicResponseWrapperNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609EventsUpsert = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/events/upsert',
    tags: ['Batch'],
    summary: 'Create or Update Multiple Marketing Events',
    description:
      'Upserts multiple Marketing Events. If a Marketing Event with the specified ID already exists, it will be updated; otherwise, a new event will be created.\n\nOnly Marketing Events originally created by the same app can be updated.',
    successDescription: 'successful operation',
  })
  .input(BatchInputMarketingEventCreateRequestParamsSchema)
  .output(BatchResponseMarketingEventPublicDefaultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609EventsExternalEventId = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}',
    tags: ['Basic'],
    summary: 'Get Marketing Event by External IDs',
    description:
      'Returns the details of a Marketing Event with the specified externalAccountId, externalEventId, if it exists.\n\nOnly Marketing Events created by the same app making the request can be retrieved.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(MarketingEventPublicReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMarketingMarketingEvents202609EventsExternalEventId = os
  .route({
    method: 'PUT',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}',
    tags: ['Basic'],
    summary: 'Create or update a marketing event',
    description:
      'Upserts a marketing event If there is an existing marketing event with the specified ID, it will be updated; otherwise a new event will be created.',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingMarketingEvents202609EventsExternalEventId = os
  .route({
    method: 'DELETE',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}',
    tags: ['Basic'],
    summary: 'Delete Marketing Event by External Ids',
    description:
      'Deletes the existing Marketing Event with the specified externalAccountId, externalEventId, if it exists.\n\nOnly Marketing Events created by the same app can be deleted.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingMarketingEvents202609EventsExternalEventId = os
  .route({
    method: 'PATCH',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}',
    tags: ['Basic'],
    summary: 'Update Marketing Event by External IDs',
    description:
      'Updates the details of an existing Marketing Event identified by its externalAccountId, externalEventId if it exists.\n\nOnly Marketing Events created by the same app can be updated.',
    successDescription: 'successful operation',
  })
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
          v.description('Indicates if the marketing event has been cancelled. Defaults to `false`'),
          v.metadata({ examples: [null] }),
        ),
      ),
      eventCompleted: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the marketing event has been completed. Defaults to `false`'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609EventsExternalEventIdCancel = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}/cancel',
    tags: ['Event Status'],
    summary: 'Mark a marketing event as cancelled',
    description: 'Mark a marketing event as cancelled.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(MarketingEventDefaultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609EventsExternalEventIdComplete = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}/complete',
    tags: ['Event Status'],
    summary: 'Mark a marketing event as completed',
    description: 'Mark a marketing event as completed',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsert = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/email-upsert',
    tags: ['Subscriber State Changes'],
    summary: 'Record a subscriber state by contact email',
    description:
      'Record a subscriber state between multiple HubSpot contacts and a marketing event, using contact email addresses. Note that the contact must already exist in HubSpot; a contact will not be created. The contactProperties field is used only when creating a new contact. These properties will not update existing contacts. ',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsert = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/upsert',
    tags: ['Subscriber State Changes'],
    summary: 'Record a subscriber state by contact ID',
    description:
      'Record a subscriber state between multiple HubSpot contacts and a marketing event, using HubSpot contact IDs. Note that the contact must already exist in HubSpot; a contact will not be created.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdown = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/participations/contacts/{contactIdentifier}/breakdown',
    tags: ['Participant State'],
    summary: 'Read participations breakdown by Contact identifier',
    description: "Read Contact's participations by identifier - email or internal id.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      contactIdentifier: v.pipe(v.string(), v.metadata({ examples: [null] })),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(CollectionResponseWithTotalParticipationBreakdownSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventId = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}',
    tags: ['Participant State'],
    summary: 'Read participations counters by Marketing Event external identifier',
    description:
      "Read Marketing event's participations counters by externalAccountId and externalEventId pair.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(AttendanceCountersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdown =
  os
    .route({
      method: 'GET',
      path: '/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}/breakdown',
      tags: ['Participant State'],
      summary: 'Read participations breakdown by Marketing Event external identifier',
      description:
        "Read Marketing event's participations breakdown with optional filters by externalAccountId and externalEventId pair.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        externalAccountId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ examples: [null], default: 10 }),
          ),
        ),
        state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponseWithTotalParticipationBreakdownSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609ParticipationsMarketingEventId = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/participations/{marketingEventId}',
    tags: ['Participant State'],
    summary: 'Read participations counters by Marketing Event internal identifier',
    description:
      "Read Marketing event's participations counters by internal identifier marketingEventId.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      marketingEventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(AttendanceCountersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdown = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/participations/{marketingEventId}/breakdown',
    tags: ['Participant State'],
    summary: 'Read participations breakdown by Marketing Event internal identifier',
    description:
      "Read Marketing event's participations breakdown with optional filters by internal identifier marketingEventId.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      marketingEventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      contactIdentifier: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      state: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(CollectionResponseWithTotalParticipationBreakdownSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609AppIdSettings = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/{appId}/settings',
    tags: ['Settings'],
    summary: 'Retrieve the application settings',
    description: 'Retrieve the current settings for the application.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(EventDetailSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609AppIdSettings = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/{appId}/settings',
    tags: ['Settings'],
    summary: 'Update the application settings',
    description: 'Create or update the current settings for the application.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609ExternalEventIdIdentifiers = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/{externalEventId}/identifiers',
    tags: ['Identifiers'],
    summary: 'Find Marketing Events by External Event Id',
    description:
      'This endpoint searches the portal for all Marketing Events whose externalEventId matches the value provided in the request.\n\nIt retrieves the objectId and additional event details for each matching Marketing Event.\n\nSince multiple Marketing Events can have the same externalEventId, the endpoint returns all matching results.\n\nNote: Marketing Events become searchable by externalEventId a few minutes after creation.',
    successDescription: 'successful operation',
  })
  .input(v.object({ externalEventId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketingMarketingEvents202609ObjectId = os
  .route({
    method: 'GET',
    path: '/marketing/marketing-events/2026-09/{objectId}',
    tags: ['Basic'],
    summary: 'Get Marketing Event by objectId',
    description:
      'Returns the details of a Marketing Event with the specified objectId, if it exists.',
    successDescription: 'successful operation',
  })
  .input(v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(MarketingEventPublicReadResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMarketingMarketingEvents202609ObjectId = os
  .route({
    method: 'DELETE',
    path: '/marketing/marketing-events/2026-09/{objectId}',
    tags: ['Basic'],
    summary: 'Delete Marketing Event by objectId',
    description: 'Deletes the existing Marketing Event with the specified objectId, if it exists.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMarketingMarketingEvents202609ObjectId = os
  .route({
    method: 'PATCH',
    path: '/marketing/marketing-events/2026-09/{objectId}',
    tags: ['Basic'],
    summary: 'Update Marketing Event by objectId',
    description:
      'Updates the details of an existing Marketing Event identified by its objectId, if it exists.',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreate = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/create',
    tags: ['Event Attendees'],
    summary: 'Record Participants by ContactId with Marketing Event Object Id',
    description:
      'Records the participation of multiple HubSpot contacts in a Marketing Event using their HubSpot contact IDs.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreate = os
  .route({
    method: 'POST',
    path: '/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/email-create',
    tags: ['Event Attendees'],
    summary: 'Record Participants by Email with Marketing Event Object Id',
    description:
      'Records the participation of multiple HubSpot contacts in a Marketing Event using their email addresses.\n\nIf a contact does not exist, it will be automatically created. The contactProperties field is used exclusively for creating new contacts and will not update properties of existing contacts.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
