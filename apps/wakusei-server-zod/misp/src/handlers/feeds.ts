import { os } from '@orpc/server'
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

export const getFeeds = os
  .route({
    method: 'GET',
    path: '/feeds',
    tags: ['Feeds'],
    summary: 'Get a list of feeds',
    successDescription: 'Get feeds response',
  })
  .output(z.array(z.object({ Feed: FeedSchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsViewFeedId = os
  .route({
    method: 'GET',
    path: '/feeds/view/{feedId}',
    tags: ['Feeds'],
    summary: 'Get a feed by ID',
    successDescription: 'Get feed response',
  })
  .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
  .output(z.object({ Feed: FeedSchema.exactOptional() }))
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
    z.object({
      feedId: z.union([FeedIdSchema, UUIDSchema]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsEnableFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/enable/{feedId}',
    tags: ['Feeds'],
    summary: 'Enable feed',
    successDescription: 'Enable feed response',
  })
  .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsDisableFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/disable/{feedId}',
    tags: ['Feeds'],
    summary: 'Disable feed',
    successDescription: 'Disable feed response',
  })
  .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsCacheFeedsCacheFeedsScope = os
  .route({
    method: 'POST',
    path: '/feeds/cacheFeeds/{cacheFeedsScope}',
    tags: ['Feeds'],
    summary: 'Cache feeds',
    successDescription: 'Cache feeds response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsFetchFromFeedFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/fetchFromFeed/{feedId}',
    tags: ['Feeds'],
    summary: 'Fetch from feed by ID',
    successDescription: 'Fetch feed response',
  })
  .input(z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      result: z
        .string()
        .meta({ examples: ['Pull queued for background execution.'] })
        .exactOptional(),
    }),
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
    z.object({
      result: z
        .string()
        .meta({ examples: ['Pull queued for background execution.'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
