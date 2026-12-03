import { os } from '@orpc/server'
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

export const getFeeds = os
  .route({
    method: 'GET',
    path: '/feeds',
    tags: ['Feeds'],
    summary: 'Get a list of feeds',
    successDescription: 'Get feeds response',
  })
  .output(v.array(v.partial(v.object({ Feed: FeedSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsViewFeedId = os
  .route({
    method: 'GET',
    path: '/feeds/view/{feedId}',
    tags: ['Feeds'],
    summary: 'Get a feed by ID',
    successDescription: 'Get feed response',
  })
  .input(v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Feed: FeedSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsAdd = os
  .route({
    method: 'POST',
    path: '/feeds/add',
    tags: ['Feeds'],
    summary: 'Add a feed',
    successDescription: 'Get feed response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeedsEditFeedId = os
  .route({
    method: 'PUT',
    path: '/feeds/edit/{feedId}',
    tags: ['Feeds'],
    summary: 'Edit a feed',
    successDescription: 'Get feed response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsEnableFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/enable/{feedId}',
    tags: ['Feeds'],
    summary: 'Enable feed',
    successDescription: 'Enable feed response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsDisableFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/disable/{feedId}',
    tags: ['Feeds'],
    summary: 'Disable feed',
    successDescription: 'Disable feed response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsCacheFeedsCacheFeedsScope = os
  .route({
    method: 'POST',
    path: '/feeds/cacheFeeds/{cacheFeedsScope}',
    tags: ['Feeds'],
    summary: 'Cache feeds',
    successDescription: 'Cache feeds response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsFetchFromFeedFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/fetchFromFeed/{feedId}',
    tags: ['Feeds'],
    summary: 'Fetch from feed by ID',
    successDescription: 'Fetch feed response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsFetchFromAllFeeds = os
  .route({
    method: 'POST',
    path: '/feeds/fetchFromAllFeeds',
    tags: ['Feeds'],
    summary: 'Fetch from all feeds',
    successDescription: 'Fetch all feeds response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
