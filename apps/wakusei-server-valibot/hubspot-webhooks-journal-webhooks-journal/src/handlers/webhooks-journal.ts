import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchResponseJournalFetchResponseSchema,
  CollectionResponseSubscriptionResponseNoPagingSchema,
  CrmObjectSnapshotBatchRequestSchema,
  CrmObjectSnapshotBatchResponseSchema,
  FilterCreateRequestSchema,
  FilterCreateResponseSchema,
  FilterResponseSchema,
  JournalFetchResponseSchema,
  SnapshotStatusResponseSchema,
  SubscriptionResponseSchema,
  SubscriptionUpsertRequestSchema,
} from '../components'

export const getWebhooksJournalJournalLocal202609BatchEarliestCount = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal-local/2026-09/batch/earliest/{count}',
    tags: ['Batch'],
    summary: 'Fetch earliest batch',
    description:
      "Retrieve the oldest entries still available in your app's journal, up to `count`.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            examples: [null],
          }),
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournalLocal202609BatchLatestCount = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal-local/2026-09/batch/latest/{count}',
    tags: ['Batch'],
    summary: 'Retrieve Latest Batch',
    description:
      "Retrieve the most recent entries in your app's journal, up to `count`. Entries are returned oldest first.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            examples: [null],
          }),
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksJournalJournalLocal202609BatchRead = os
  .route({
    method: 'POST',
    path: '/webhooks-journal/journal-local/2026-09/batch/read',
    tags: ['Batch'],
    summary: 'Batch read',
    description:
      "Fetch up to 100 journal entries by offset in a single request. Offsets that can't be fetched don't fail the request; they're listed in `errors` and counted in `numErrors`.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      installPortalId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
        v.description(
          "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournalLocal202609BatchOffsetNextCount = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal-local/2026-09/batch/{offset}/next/{count}',
    tags: ['Batch'],
    summary: 'Fetch Batch',
    description:
      "Retrieve up to `count` entries that follow the given offset. Pass the last entry's `currentOffset` to fetch the next page.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            examples: [null],
          }),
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournalLocal202609Earliest = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal-local/2026-09/earliest',
    tags: ['Basic'],
    summary: 'Retrieve earliest',
    description:
      "Retrieve the oldest entry still available in your app's journal. Use `installPortalId` to limit it to one account.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      installPortalId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(JournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournalLocal202609Latest = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal-local/2026-09/latest',
    tags: ['Basic'],
    summary: 'Retrieve latest',
    description:
      "Retrieve the most recent entry in your app's journal. Use `installPortalId` to limit it to one account.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      installPortalId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(JournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournalLocal202609OffsetOffsetNext = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal-local/2026-09/offset/{offset}/next',
    tags: ['Basic'],
    summary: 'Retrieve Next Batch',
    description:
      "Retrieve the entry that follows the given offset. Fails with a `404` if the offset has expired or doesn't exist.",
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(JournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournalLocal202609StatusStatusId = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal-local/2026-09/status/{statusId}',
    tags: ['Basic'],
    summary: 'Retrieve status',
    description:
      'Retrieve the status of a snapshot request. Use the `snapshotStatusId` returned when the snapshot was requested.',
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
  .output(SnapshotStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournal202609BatchEarliestCount = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal/2026-09/batch/earliest/{count}',
    tags: ['Batch'],
    summary: 'Fetch Earliest Batch',
    description:
      "Retrieve the oldest entries still available in your app's journal, up to `count`.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            examples: [null],
          }),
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournal202609BatchLatestCount = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal/2026-09/batch/latest/{count}',
    tags: ['Batch'],
    summary: 'Retrieve latest batch',
    description:
      "Retrieve the most recent entries in your app's journal, up to `count`. Entries are returned oldest first.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            examples: [null],
          }),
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksJournalJournal202609BatchRead = os
  .route({
    method: 'POST',
    path: '/webhooks-journal/journal/2026-09/batch/read',
    tags: ['Batch'],
    summary: 'Batch read',
    description:
      "Fetch up to 100 journal entries by offset in a single request. Offsets that can't be fetched don't fail the request; they're listed in `errors` and counted in `numErrors`.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      installPortalId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
        v.description(
          "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournal202609BatchOffsetNextCount = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal/2026-09/batch/{offset}/next/{count}',
    tags: ['Batch'],
    summary: 'Fetch Batch',
    description:
      "Retrieve up to `count` entries that follow the given offset. Pass the last entry's `currentOffset` to fetch the next page.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: 1,
            maximum: 2147483647,
            examples: [null],
          }),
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(BatchResponseJournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournal202609Earliest = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal/2026-09/earliest',
    tags: ['Basic'],
    summary: 'Retrieve earliest entry',
    description:
      "Retrieve the oldest entry still available in your app's journal. Use `installPortalId` to limit it to one account.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      installPortalId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(JournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournal202609Latest = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal/2026-09/latest',
    tags: ['Basic'],
    summary: 'Retrieve latest journal',
    description:
      "Retrieve the most recent entry in your app's journal. Use `installPortalId` to limit it to one account.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      installPortalId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(JournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournal202609OffsetOffsetNext = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal/2026-09/offset/{offset}/next',
    tags: ['Basic'],
    summary: 'Retrieve Next Entries',
    description:
      "Retrieve the entry that follows the given offset. Fails with a `404` if the offset has expired or doesn't exist.",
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
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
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
  .output(JournalFetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalJournal202609StatusStatusId = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/journal/2026-09/status/{statusId}',
    tags: ['Basic'],
    summary: 'Retrieve status',
    description:
      'Retrieve the status of a snapshot request. Use the `snapshotStatusId` returned when the snapshot was requested.',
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
  .output(SnapshotStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksJournalSnapshots202609Crm = os
  .route({
    method: 'POST',
    path: '/webhooks-journal/snapshots/2026-09/crm',
    tags: ['Advanced'],
    summary: 'Create Snapshot',
    description:
      "Capture the current state of up to 200 CRM objects. Each snapshot is written to your journal as a `SNAPSHOT` entry, and its progress can be checked with the status endpoint using the returned `snapshotStatusId`. This operation doesn't count toward the standard daily and ten-secondly rate limits, but is limited to 10 requests per second per app.",
    successDescription: 'successful operation',
  })
  .input(CrmObjectSnapshotBatchRequestSchema)
  .output(CrmObjectSnapshotBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalSubscriptions202609 = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/subscriptions/2026-09',
    tags: ['Basic'],
    summary: 'List subscriptions',
    description: "Retrieve all of your app's subscriptions.",
    successDescription: 'successful operation',
  })
  .output(CollectionResponseSubscriptionResponseNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksJournalSubscriptions202609 = os
  .route({
    method: 'POST',
    path: '/webhooks-journal/subscriptions/2026-09',
    tags: ['Basic'],
    summary: 'Upsert subscription',
    description:
      'Create a subscription, or update the existing one with the same subscription type, object type, and account. The request body sets which actions and objects are recorded in your journal.',
    successDescription: 'successful operation',
  })
  .input(SubscriptionUpsertRequestSchema)
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksJournalSubscriptions202609Filters = os
  .route({
    method: 'POST',
    path: '/webhooks-journal/subscriptions/2026-09/filters',
    tags: ['Advanced'],
    summary: 'Create Filter',
    description:
      'Add a filter to a subscription. When a subscription has filters, only events that match at least one of them are recorded in your journal.',
    successDescription: 'successful operation',
  })
  .input(FilterCreateRequestSchema)
  .output(FilterCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionId = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/subscriptions/2026-09/filters/subscription/{subscriptionId}',
    tags: ['Basic'],
    summary: 'Retrieve filters',
    description: 'Retrieve all filters attached to a subscription.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      subscriptionId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(v.pipe(v.array(FilterResponseSchema), v.metadata({ examples: [null] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalSubscriptions202609FiltersFilterId = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    tags: ['Basic'],
    summary: 'Retrieve filter',
    description: 'Retrieve a filter by its ID.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      filterId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(FilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksJournalSubscriptions202609FiltersFilterId = os
  .route({
    method: 'DELETE',
    path: '/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    tags: ['Basic'],
    summary: 'Delete filter',
    description: "Delete a filter from its subscription. This can't be undone.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      filterId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksJournalSubscriptions202609PortalsPortalId = os
  .route({
    method: 'DELETE',
    path: '/webhooks-journal/subscriptions/2026-09/portals/{portalId}',
    tags: ['Basic'],
    summary: 'Delete Subscription',
    description:
      "Delete all of your app's subscriptions for an account, along with their filters. Changes in that account are no longer recorded in your journal.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      portalId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksJournalSubscriptions202609SubscriptionId = os
  .route({
    method: 'GET',
    path: '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    tags: ['Basic'],
    summary: 'Retrieve subscription',
    description: 'Retrieve a subscription by its ID.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      subscriptionId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksJournalSubscriptions202609SubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    tags: ['Basic'],
    summary: 'Delete subscription',
    description: 'Delete a subscription by its ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      subscriptionId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
