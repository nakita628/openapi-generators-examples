import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const webhooksJournalRouter = t.router({
  getWebhooksJournalJournalLocal202609BatchEarliestCount: t.procedure
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609BatchLatestCount: t.procedure
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalJournalLocal202609BatchRead: t.procedure
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCount: t.procedure
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609Earliest: t.procedure
    .input(
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609Latest: t.procedure
    .input(
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609OffsetOffsetNext: t.procedure
    .input(
      v.object({
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609StatusStatusId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchEarliestCount: t.procedure
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchLatestCount: t.procedure
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalJournal202609BatchRead: t.procedure
    .input(
      v.object({
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchOffsetNextCount: t.procedure
    .input(
      v.object({
        count: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609Earliest: t.procedure
    .input(
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609Latest: t.procedure
    .input(
      v.partial(
        v.object({
          installPortalId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609OffsetOffsetNext: t.procedure
    .input(
      v.object({
        offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
        installPortalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609StatusStatusId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalSnapshots202609Crm: t.procedure
    .input(CrmObjectSnapshotBatchRequestSchema)
    .output(CrmObjectSnapshotBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609: t.procedure
    .output(CollectionResponseSubscriptionResponseNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalSubscriptions202609: t.procedure
    .input(SubscriptionUpsertRequestSchema)
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalSubscriptions202609Filters: t.procedure
    .input(FilterCreateRequestSchema)
    .output(FilterCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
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
    .output(v.pipe(v.array(FilterResponseSchema), v.metadata({ examples: [null] })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609FiltersFilterId: t.procedure
    .input(
      v.object({
        filterId: v.pipe(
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
    .output(FilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609FiltersFilterId: t.procedure
    .input(
      v.object({
        filterId: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609PortalsPortalId: t.procedure
    .input(
      v.object({
        portalId: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609SubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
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
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609SubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
