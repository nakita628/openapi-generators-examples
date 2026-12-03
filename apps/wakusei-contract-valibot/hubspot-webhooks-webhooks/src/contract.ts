import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchResponseJournalFetchResponseSchema,
  BatchResponseSubscriptionResponseSchema,
  CollectionResponseSubscriptionResponseNoPagingSchema,
  CrmObjectSnapshotBatchRequestSchema,
  CrmObjectSnapshotBatchResponseSchema,
  FilterCreateRequestSchema,
  FilterCreateResponseSchema,
  FilterResponseSchema,
  JournalFetchResponseSchema,
  SettingsResponseSchema,
  SnapshotStatusResponseSchema,
  SubscriptionBatchUpdateRequestSchema,
  SubscriptionListResponseSchema,
  SubscriptionResponse1Schema,
  SubscriptionResponseSchema,
  SubscriptionUpsertRequestSchema,
  ThrottlingSettingsSchema,
} from './components'

export const contract = {
  getAppWebhooks202609AppIdSettings: oc
    .route({
      method: 'GET',
      path: '/app-webhooks/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Read webhook settings',
      description:
        'Retrieve the webhook settings for the specified app, including the webhook’s target URL, throttle configuration, and create/update date.',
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
    .output(SettingsResponseSchema),
  putAppWebhooks202609AppIdSettings: oc
    .route({
      method: 'PUT',
      path: '/app-webhooks/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Update webhook settings',
      description: 'Update webhook settings for the specified app.',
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
        targetUrl: v.pipe(
          v.string(),
          v.description('The URL to which webhook events will be sent. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
        throttling: ThrottlingSettingsSchema,
      }),
    )
    .output(SettingsResponseSchema),
  deleteAppWebhooks202609AppIdSettings: oc
    .route({
      method: 'DELETE',
      path: '/app-webhooks/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Delete webhook settings',
      description:
        'Delete the webhook settings for the specified app. Event subscriptions will not be deleted, but will be paused until another webhook is created.',
      successStatus: 204,
      successDescription: 'No content',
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
    ),
  getAppWebhooks202609AppIdSubscriptions: oc
    .route({
      method: 'GET',
      path: '/app-webhooks/2026-09/{appId}/subscriptions',
      tags: ['Basic'],
      summary: 'Read event subscriptions',
      description: 'Retrieve event subscriptions for the specified app.',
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
    .output(SubscriptionListResponseSchema),
  postAppWebhooks202609AppIdSubscriptions: oc
    .route({
      method: 'POST',
      path: '/app-webhooks/2026-09/{appId}/subscriptions',
      tags: ['Basic'],
      summary: 'Create an event subscription',
      description: 'Create new event subscription for the specified app.',
      successStatus: 201,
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
        active: v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the subscription is active.'),
          v.metadata({ examples: [null] }),
        ),
        eventType: v.pipe(
          v.picklist([
            'company.associationChange',
            'company.creation',
            'company.deletion',
            'company.merge',
            'company.propertyChange',
            'company.restore',
            'contact.associationChange',
            'contact.creation',
            'contact.deletion',
            'contact.merge',
            'contact.privacyDeletion',
            'contact.propertyChange',
            'contact.restore',
            'conversation.creation',
            'conversation.deletion',
            'conversation.newMessage',
            'conversation.privacyDeletion',
            'conversation.propertyChange',
            'deal.associationChange',
            'deal.creation',
            'deal.deletion',
            'deal.merge',
            'deal.propertyChange',
            'deal.restore',
            'event.completed',
            'line_item.associationChange',
            'line_item.creation',
            'line_item.deletion',
            'line_item.merge',
            'line_item.propertyChange',
            'line_item.restore',
            'object.associationChange',
            'object.creation',
            'object.deletion',
            'object.merge',
            'object.propertyChange',
            'object.restore',
            'product.creation',
            'product.deletion',
            'product.merge',
            'product.propertyChange',
            'product.restore',
            'ticket.associationChange',
            'ticket.creation',
            'ticket.deletion',
            'ticket.merge',
            'ticket.propertyChange',
            'ticket.restore',
          ]),
          v.description(
            'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
          ),
          v.metadata({ examples: [null] }),
        ),
        eventTypeName: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing a human-readable name for the event type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        objectTypeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the ID of the object type associated with the subscription.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string indicating the specific property name related to the event type, if applicable.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SubscriptionResponseSchema),
  postAppWebhooks202609AppIdSubscriptionsBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/app-webhooks/2026-09/{appId}/subscriptions/batch/update',
      tags: ['Batch'],
      summary: 'Batch create event subscriptions',
      description: 'Batch create event subscriptions for the specified app.',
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
        inputs: v.pipe(
          v.array(SubscriptionBatchUpdateRequestSchema),
          v.description(
            'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSubscriptionResponseSchema),
  getAppWebhooks202609AppIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
      tags: ['Basic'],
      summary: 'Read an event subscription',
      description: 'Retrieve a specific event subscription by ID.',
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
        subscriptionId: v.pipe(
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
    .output(SubscriptionResponseSchema),
  deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
      tags: ['Basic'],
      summary: 'Delete event subscription',
      description: 'Delete an existing event subscription by ID.',
      successStatus: 204,
      successDescription: 'No content',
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
        subscriptionId: v.pipe(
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
    ),
  patchAppWebhooks202609AppIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'PATCH',
      path: '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
      tags: ['Basic'],
      summary: 'Update an event subscription',
      description: 'Update an existing event subscription by ID.',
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
        subscriptionId: v.pipe(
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
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(SubscriptionResponseSchema),
  getWebhooksJournalJournalLocal202609BatchEarliestCount: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal-local/2026-09/batch/earliest/{count}',
      tags: ['Batch'],
      summary: 'Retrieve Batch',
      description:
        'Retrieve the earliest batch of webhook journal entries based on the specified count. This endpoint is useful for fetching a specific number of the earliest entries in the webhook journal for analysis or processing.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  getWebhooksJournalJournalLocal202609BatchLatestCount: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal-local/2026-09/batch/latest/{count}',
      tags: ['Batch'],
      summary: 'Retrieve latest batch',
      description:
        'Retrieve the latest batch of webhook journal entries. This endpoint is useful for accessing the most recent data entries processed by the webhook journal. It requires specifying the number of entries to retrieve.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  postWebhooksJournalJournalLocal202609BatchRead: oc
    .route({
      method: 'POST',
      path: '/webhooks-journal/journal-local/2026-09/batch/read',
      tags: ['Batch'],
      summary: 'Batch read',
      description:
        'Perform a batch read operation on the webhooks journal. This endpoint allows you to read multiple entries from the journal in a single request. It requires a JSON request body specifying the inputs to be read. The response includes the results of the batch read operation, and may return multiple statuses if there are errors.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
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
        ),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('An array of strings to be processed. This property is required.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCount: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal-local/2026-09/batch/{offset}/next/{count}',
      tags: ['Batch'],
      summary: 'Retrieve batch',
      description:
        'Retrieve a batch of webhook journal entries starting from a specified offset. This endpoint allows you to fetch a defined number of entries, facilitating the processing of webhook data in manageable chunks.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  getWebhooksJournalJournalLocal202609Earliest: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal-local/2026-09/earliest',
      tags: ['Basic'],
      summary: 'Retrieve earliest',
      description:
        'Retrieve the earliest entry from the webhooks journal for the specified portal. This endpoint is useful for accessing the oldest records in the journal, which can be helpful for auditing or tracking purposes.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(JournalFetchResponseSchema),
  getWebhooksJournalJournalLocal202609Latest: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal-local/2026-09/latest',
      tags: ['Basic'],
      summary: 'Retrieve latest journal',
      description:
        'Retrieve the latest entries from the webhooks journal for the specified portal. This endpoint is useful for accessing the most recent webhook events that have been logged, allowing you to process or analyze them as needed.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(JournalFetchResponseSchema),
  getWebhooksJournalJournalLocal202609OffsetOffsetNext: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal-local/2026-09/offset/{offset}/next',
      tags: ['Basic'],
      summary: 'Retrieve Next Batch',
      description:
        'Retrieve the next set of webhook journal entries starting from a specified offset. This endpoint is useful for paginating through webhook journal data in a sequential manner, allowing you to fetch entries beyond a given point.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(JournalFetchResponseSchema),
  getWebhooksJournalJournalLocal202609StatusStatusId: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal-local/2026-09/status/{statusId}',
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a specific webhook journal entry using its unique status ID. This endpoint is useful for monitoring the progress or completion of webhook processing tasks.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        statusId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SnapshotStatusResponseSchema),
  getWebhooksJournalJournal202609BatchEarliestCount: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal/2026-09/batch/earliest/{count}',
      tags: ['Batch'],
      summary: 'Retrieve Batch',
      description:
        'Retrieve the earliest batch of webhook journal entries up to the specified count. This endpoint is useful for fetching historical webhook data in batches, allowing you to process or analyze the earliest entries first.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  getWebhooksJournalJournal202609BatchLatestCount: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal/2026-09/batch/latest/{count}',
      tags: ['Batch'],
      summary: 'Retrieve latest batch',
      description:
        'Retrieve the latest batch of webhook journal entries. This endpoint allows you to specify the number of entries to fetch, providing a way to access recent webhook activity within your HubSpot account.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  postWebhooksJournalJournal202609BatchRead: oc
    .route({
      method: 'POST',
      path: '/webhooks-journal/journal/2026-09/batch/read',
      tags: ['Batch'],
      summary: 'Batch read',
      description:
        'Perform a batch read operation on the webhooks journal for the specified date. This endpoint allows you to retrieve multiple entries from the webhooks journal in a single request, which can be useful for processing large amounts of data efficiently.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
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
        ),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('An array of strings to be processed. This property is required.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  getWebhooksJournalJournal202609BatchOffsetNextCount: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal/2026-09/batch/{offset}/next/{count}',
      tags: ['Batch'],
      summary: 'Fetch Batch Entries',
      description:
        'Retrieve a batch of webhook journal entries starting from a specified offset. This endpoint allows you to fetch a specified number of entries, making it useful for paginating through large sets of webhook journal data.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema),
  getWebhooksJournalJournal202609Earliest: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal/2026-09/earliest',
      tags: ['Basic'],
      summary: 'Retrieve earliest',
      description:
        'Retrieve the earliest entry from the webhooks journal for the specified version. This endpoint is useful for accessing the oldest records available in the journal, which can be helpful for auditing or historical data analysis.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(JournalFetchResponseSchema),
  getWebhooksJournalJournal202609Latest: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal/2026-09/latest',
      tags: ['Basic'],
      summary: 'Retrieve latest journal',
      description:
        'Retrieve the latest entries from the webhooks journal for the specified portal. This endpoint is useful for accessing the most recent webhook events processed by your HubSpot account. It allows you to filter the results by the portal ID to ensure you are retrieving data relevant to a specific installation.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(JournalFetchResponseSchema),
  getWebhooksJournalJournal202609OffsetOffsetNext: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal/2026-09/offset/{offset}/next',
      tags: ['Basic'],
      summary: 'Retrieve Next Batch',
      description:
        'Retrieve the next batch of webhook journal entries starting from a specified offset. This endpoint is useful for paginating through large sets of webhook data, allowing you to continue fetching entries from where you last left off.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(JournalFetchResponseSchema),
  getWebhooksJournalJournal202609StatusStatusId: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/journal/2026-09/status/{statusId}',
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a specific webhook journal snapshot entry using its snapshot ID. This endpoint is useful for checking the current state of a webhooks journal snapshot, such as whether it is pending, in progress, successful, failed, or expired.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        statusId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SnapshotStatusResponseSchema),
  postWebhooksJournalSnapshots202609Crm: oc
    .route({
      method: 'POST',
      path: '/webhooks-journal/snapshots/2026-09/crm',
      tags: ['Advanced'],
      summary: 'Create Snapshot',
      description:
        'Create a batch of CRM object snapshots for the specified portal. This endpoint allows you to capture the state of CRM objects at a specific point in time, which can be useful for auditing or historical analysis. The request requires a list of CRM object snapshot requests, each specifying the portal ID, object ID, object type ID, and properties to include in the snapshot.',
      successDescription: 'successful operation',
    })
    .input(CrmObjectSnapshotBatchRequestSchema)
    .output(CrmObjectSnapshotBatchResponseSchema),
  getWebhooksJournalSubscriptions202609: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/subscriptions/2026-09',
      tags: ['Basic'],
      summary: 'Get Existing Subscriptions',
      description: 'Fetch existing subscriptions for the authenticated app',
      successDescription: 'successful operation',
    })
    .output(CollectionResponseSubscriptionResponseNoPagingSchema),
  postWebhooksJournalSubscriptions202609: oc
    .route({
      method: 'POST',
      path: '/webhooks-journal/subscriptions/2026-09',
      tags: ['Basic'],
      summary: 'Upsert Subscription',
      description:
        'Create or update an existing subscription by specifying the fields and shapes of what events you need to listen to. Full documentation on potential subscription types can be found on the overview documentation page. ',
      successDescription: 'successful operation',
    })
    .input(SubscriptionUpsertRequestSchema)
    .output(SubscriptionResponse1Schema),
  postWebhooksJournalSubscriptions202609Filters: oc
    .route({
      method: 'POST',
      path: '/webhooks-journal/subscriptions/2026-09/filters',
      tags: ['Advanced'],
      summary: 'Create Filter',
      description:
        'Create a new filter for a webhook subscription in your HubSpot account. This endpoint allows you to define specific conditions that a webhook event must meet to trigger the subscription. It is useful for managing and customizing the behavior of webhook subscriptions based on specific criteria.',
      successDescription: 'successful operation',
    })
    .input(FilterCreateRequestSchema)
    .output(FilterCreateResponseSchema),
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/subscriptions/2026-09/filters/subscription/{subscriptionId}',
      tags: ['Basic'],
      summary: 'Retrieve Filters',
      description:
        'Retrieve the filters associated with a specific webhook subscription in the HubSpot account. This endpoint is useful for obtaining detailed information about the filters applied to a given subscription, identified by its subscription ID.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        subscriptionId: v.pipe(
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
    .output(v.pipe(v.array(FilterResponseSchema), v.metadata({ examples: [null] }))),
  getWebhooksJournalSubscriptions202609FiltersFilterId: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
      tags: ['Basic'],
      summary: 'Retrieve filter',
      description:
        'Retrieve details of a specific filter associated with a webhook subscription in the HubSpot account. This endpoint is useful for accessing the configuration and conditions of a filter by its unique identifier.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        filterId: v.pipe(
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
    .output(FilterResponseSchema),
  deleteWebhooksJournalSubscriptions202609FiltersFilterId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
      tags: ['Basic'],
      summary: 'Delete filter',
      description:
        'Delete a specific filter associated with a webhook journal subscription. This operation is useful for managing and cleaning up filters that are no longer needed in your subscription setup. The endpoint requires the unique identifier of the filter to be deleted.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        filterId: v.pipe(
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
    ),
  deleteWebhooksJournalSubscriptions202609PortalsPortalId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks-journal/subscriptions/2026-09/portals/{portalId}',
      tags: ['Basic'],
      summary: 'Delete subscription',
      description:
        'Delete a webhook journal subscription for a specific portal. This operation removes the subscription associated with the given portalId, and no content is returned upon successful deletion.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        portalId: v.pipe(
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
    ),
  getWebhooksJournalSubscriptions202609SubscriptionId: oc
    .route({
      method: 'GET',
      path: '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
      tags: ['Basic'],
      summary: 'Retrieve subscription',
      description:
        "Retrieve details of a specific webhook subscription using its unique identifier. This endpoint is useful for obtaining information about a particular subscription's configuration and status within the HubSpot account.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        subscriptionId: v.pipe(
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
    .output(SubscriptionResponse1Schema),
  deleteWebhooksJournalSubscriptions202609SubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
      tags: ['Basic'],
      summary: 'Delete subscription',
      description:
        'Delete a specific webhook journal subscription using its unique identifier. This operation is useful for managing and cleaning up subscriptions that are no longer needed or relevant.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        subscriptionId: v.pipe(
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
    ),
}
