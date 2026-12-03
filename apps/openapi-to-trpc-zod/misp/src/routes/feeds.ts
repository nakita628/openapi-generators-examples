import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DistributionLevelIdSchema,
  EventIdSchema,
  FeedCachingEnabledFlagSchema,
  FeedDeleteLocalFileFlagSchema,
  FeedDeltaMergeFlagSchema,
  FeedEnabledFlagSchema,
  FeedFixedEventSchema,
  FeedForceToIDSFlagSchema,
  FeedHeadersSchema,
  FeedIdSchema,
  FeedInputSourceSchema,
  FeedLookupVisibleFlagSchema,
  FeedNameSchema,
  FeedOverrideIDSFlagSchema,
  FeedProviderSchema,
  FeedRulesSchema,
  FeedSchema,
  FeedSourceFormatSchema,
  FeedUrlSchema,
  OrganisationIdSchema,
  PublishedFlagSchema,
  SharingGroupIdSchema,
  TagIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure
    .output(z.array(z.object({ Feed: FeedSchema.exactOptional() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsViewFeedId: t.procedure
    .input(z.object({ feedId: z.xor([FeedIdSchema, UUIDSchema]) }))
    .output(z.object({ Feed: FeedSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsAdd: t.procedure
    .input(
      z.object({
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ Feed: FeedSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsEditFeedId: t.procedure
    .input(
      z.object({
        feedId: z.xor([FeedIdSchema, UUIDSchema]),
        id: FeedIdSchema.exactOptional(),
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ Feed: FeedSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsEnableFeedId: t.procedure
    .input(z.object({ feedId: z.xor([FeedIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Feed enabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed enabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/enable/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsDisableFeedId: t.procedure
    .input(z.object({ feedId: z.xor([FeedIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Feed disabled.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed disabled.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/disable/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsCacheFeedsCacheFeedsScope: t.procedure
    .input(z.object({ cacheFeedsScope: z.enum(['all', 'csv', 'freetext']) }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Feed caching job initiated.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Feed caching job initiated.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/feeds/cacheFeed'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromFeedFeedId: t.procedure
    .input(z.object({ feedId: z.xor([FeedIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        result: z
          .string()
          .meta({ examples: ['Pull queued for background execution.'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromAllFeeds: t.procedure
    .output(
      z.object({
        result: z
          .string()
          .meta({ examples: ['Pull queued for background execution.'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
