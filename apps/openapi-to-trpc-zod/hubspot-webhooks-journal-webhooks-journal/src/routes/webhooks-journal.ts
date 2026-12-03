import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const webhooksJournalRouter = t.router({
  getWebhooksJournalJournalLocal202609BatchEarliestCount: t.procedure
    .input(
      z.object({
        count: z
          .int32()
          .min(1)
          .meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609BatchLatestCount: t.procedure
    .input(
      z.object({
        count: z
          .int32()
          .min(1)
          .meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalJournalLocal202609BatchRead: t.procedure
    .input(
      z.object({
        installPortalId: z
          .int32()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCount: t.procedure
    .input(
      z.object({
        count: z
          .int32()
          .min(1)
          .meta({ examples: [null] }),
        offset: z.string().meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609Earliest: t.procedure
    .input(
      z.object({
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609Latest: t.procedure
    .input(
      z.object({
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609OffsetOffsetNext: t.procedure
    .input(
      z.object({
        offset: z.string().meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609StatusStatusId: t.procedure
    .input(z.object({ statusId: z.uuid().meta({ examples: [null] }) }))
    .output(SnapshotStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchEarliestCount: t.procedure
    .input(
      z.object({
        count: z
          .int32()
          .min(1)
          .meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchLatestCount: t.procedure
    .input(
      z.object({
        count: z
          .int32()
          .min(1)
          .meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalJournal202609BatchRead: t.procedure
    .input(
      z.object({
        installPortalId: z
          .int32()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchOffsetNextCount: t.procedure
    .input(
      z.object({
        count: z
          .int32()
          .min(1)
          .meta({ examples: [null] }),
        offset: z.string().meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609Earliest: t.procedure
    .input(
      z.object({
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609Latest: t.procedure
    .input(
      z.object({
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609OffsetOffsetNext: t.procedure
    .input(
      z.object({
        offset: z.string().meta({ examples: [null] }),
        installPortalId: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609StatusStatusId: t.procedure
    .input(z.object({ statusId: z.uuid().meta({ examples: [null] }) }))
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
      z.object({
        subscriptionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(z.array(FilterResponseSchema).meta({ examples: [null] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609FiltersFilterId: t.procedure
    .input(
      z.object({
        filterId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(FilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609FiltersFilterId: t.procedure
    .input(
      z.object({
        filterId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609PortalsPortalId: t.procedure
    .input(
      z.object({
        portalId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609SubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609SubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
