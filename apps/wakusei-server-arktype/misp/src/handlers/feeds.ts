import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(type({ 'Feed?': FeedSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsViewFeedId = os
  .route({
    method: 'GET',
    path: '/feeds/view/{feedId}',
    tags: ['Feeds'],
    summary: 'Get a feed by ID',
    successDescription: 'Get feed response',
  })
  .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
  .output(type({ 'Feed?': FeedSchema }))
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
    type({
      'name?': FeedNameSchema,
      'provider?': FeedProviderSchema,
      'url?': FeedUrlSchema,
      'rules?': FeedRulesSchema,
      'enabled?': FeedEnabledFlagSchema,
      'distribution?': DistributionLevelIdSchema,
      'sharing_group_id?': SharingGroupIdSchema,
      'tag_id?': TagIdSchema,
      'source_format?': FeedSourceFormatSchema,
      'fixed_event?': FeedFixedEventSchema,
      'delta_merge?': FeedDeltaMergeFlagSchema,
      'event_id?': EventIdSchema,
      'publish?': PublishedFlagSchema,
      'override_ids?': FeedOverrideIDSFlagSchema,
      'input_source?': FeedInputSourceSchema,
      'delete_local_file?': FeedDeleteLocalFileFlagSchema,
      'lookup_visible?': FeedLookupVisibleFlagSchema,
      'headers?': FeedHeadersSchema,
      'caching_enabled?': FeedCachingEnabledFlagSchema,
      'force_to_ids?': FeedForceToIDSFlagSchema,
      'orgc_id?': OrganisationIdSchema,
    }),
  )
  .output(type({ 'Feed?': FeedSchema }))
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
    type({
      feedId: type(FeedIdSchema).or(UUIDSchema),
      'id?': FeedIdSchema,
      'name?': FeedNameSchema,
      'provider?': FeedProviderSchema,
      'url?': FeedUrlSchema,
      'rules?': FeedRulesSchema,
      'enabled?': FeedEnabledFlagSchema,
      'distribution?': DistributionLevelIdSchema,
      'sharing_group_id?': SharingGroupIdSchema,
      'tag_id?': TagIdSchema,
      'source_format?': FeedSourceFormatSchema,
      'fixed_event?': FeedFixedEventSchema,
      'delta_merge?': FeedDeltaMergeFlagSchema,
      'event_id?': EventIdSchema,
      'publish?': PublishedFlagSchema,
      'override_ids?': FeedOverrideIDSFlagSchema,
      'input_source?': FeedInputSourceSchema,
      'delete_local_file?': FeedDeleteLocalFileFlagSchema,
      'lookup_visible?': FeedLookupVisibleFlagSchema,
      'headers?': FeedHeadersSchema,
      'caching_enabled?': FeedCachingEnabledFlagSchema,
      'force_to_ids?': FeedForceToIDSFlagSchema,
      'orgc_id?': OrganisationIdSchema,
    }),
  )
  .output(type({ 'Feed?': FeedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsEnableFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/enable/{feedId}',
    tags: ['Feeds'],
    summary: 'Enable feed',
    successDescription: 'Enable feed response',
  })
  .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
  .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsDisableFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/disable/{feedId}',
    tags: ['Feeds'],
    summary: 'Disable feed',
    successDescription: 'Disable feed response',
  })
  .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
  .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsCacheFeedsCacheFeedsScope = os
  .route({
    method: 'POST',
    path: '/feeds/cacheFeeds/{cacheFeedsScope}',
    tags: ['Feeds'],
    summary: 'Cache feeds',
    successDescription: 'Cache feeds response',
  })
  .input(type({ cacheFeedsScope: type("'all' | 'csv' | 'freetext'") }))
  .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsFetchFromFeedFeedId = os
  .route({
    method: 'POST',
    path: '/feeds/fetchFromFeed/{feedId}',
    tags: ['Feeds'],
    summary: 'Fetch from feed by ID',
    successDescription: 'Fetch feed response',
  })
  .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
  .output(type({ 'result?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsFetchFromAllFeeds = os
  .route({
    method: 'POST',
    path: '/feeds/fetchFromAllFeeds',
    tags: ['Feeds'],
    summary: 'Fetch from all feeds',
    successDescription: 'Fetch all feeds response',
  })
  .output(type({ 'result?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
