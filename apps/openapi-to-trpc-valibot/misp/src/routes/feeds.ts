import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getFeeds: t.procedure.output(v.array(v.partial(v.object({ Feed: FeedSchema })))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFeedsViewFeedId: t.procedure
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(v.partial(v.object({ Feed: FeedSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsAdd: t.procedure
    .input(
      v.partial(
        v.object({
          name: FeedNameSchema,
          provider: FeedProviderSchema,
          url: FeedUrlSchema,
          rules: FeedRulesSchema,
          enabled: FeedEnabledFlagSchema,
          distribution: DistributionLevelIdSchema,
          sharing_group_id: SharingGroupIdSchema,
          tag_id: TagIdSchema,
          source_format: FeedSourceFormatSchema,
          fixed_event: FeedFixedEventSchema,
          delta_merge: FeedDeltaMergeFlagSchema,
          event_id: EventIdSchema,
          publish: PublishedFlagSchema,
          override_ids: FeedOverrideIDSFlagSchema,
          input_source: FeedInputSourceSchema,
          delete_local_file: FeedDeleteLocalFileFlagSchema,
          lookup_visible: FeedLookupVisibleFlagSchema,
          headers: FeedHeadersSchema,
          caching_enabled: FeedCachingEnabledFlagSchema,
          force_to_ids: FeedForceToIDSFlagSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ Feed: FeedSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsEditFeedId: t.procedure
    .input(
      v.object({
        feedId: v.union([FeedIdSchema, UUIDSchema]),
        id: v.optional(FeedIdSchema),
        name: v.optional(FeedNameSchema),
        provider: v.optional(FeedProviderSchema),
        url: v.optional(FeedUrlSchema),
        rules: v.optional(FeedRulesSchema),
        enabled: v.optional(FeedEnabledFlagSchema),
        distribution: v.optional(DistributionLevelIdSchema),
        sharing_group_id: v.optional(SharingGroupIdSchema),
        tag_id: v.optional(TagIdSchema),
        source_format: v.optional(FeedSourceFormatSchema),
        fixed_event: v.optional(FeedFixedEventSchema),
        delta_merge: v.optional(FeedDeltaMergeFlagSchema),
        event_id: v.optional(EventIdSchema),
        publish: v.optional(PublishedFlagSchema),
        override_ids: v.optional(FeedOverrideIDSFlagSchema),
        input_source: v.optional(FeedInputSourceSchema),
        delete_local_file: v.optional(FeedDeleteLocalFileFlagSchema),
        lookup_visible: v.optional(FeedLookupVisibleFlagSchema),
        headers: v.optional(FeedHeadersSchema),
        caching_enabled: v.optional(FeedCachingEnabledFlagSchema),
        force_to_ids: v.optional(FeedForceToIDSFlagSchema),
        orgc_id: v.optional(OrganisationIdSchema),
      }),
    )
    .output(v.partial(v.object({ Feed: FeedSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsEnableFeedId: t.procedure
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed enabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/enable/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsDisableFeedId: t.procedure
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed disabled.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/disable/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsCacheFeedsCacheFeedsScope: t.procedure
    .input(v.object({ cacheFeedsScope: v.picklist(['all', 'csv', 'freetext']) }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Feed caching job initiated.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/feeds/cacheFeed'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromFeedFeedId: t.procedure
    .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromAllFeeds: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.string(),
            v.metadata({ examples: ['Pull queued for background execution.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
