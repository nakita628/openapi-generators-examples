import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      inputs: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
          examples: [null],
        }),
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .meta({ examples: [null] }),
      offset: z.string().meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      offset: z.string().meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
  .input(z.object({ statusId: z.uuid().meta({ examples: [null] }) }))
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      inputs: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
          examples: [null],
        }),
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .meta({ examples: [null] }),
      offset: z.string().meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      offset: z.string().meta({ examples: [null] }),
      installPortalId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
  .input(z.object({ statusId: z.uuid().meta({ examples: [null] }) }))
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
    z.object({
      subscriptionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(z.array(FilterResponseSchema).meta({ examples: [null] }))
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
    z.object({
      filterId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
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
    z.object({
      filterId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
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
    z.object({
      portalId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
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
    z.object({
      subscriptionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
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
    z.object({
      subscriptionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
