import { os } from '@orpc/server'
import * as v from 'valibot'
import { FeedIdSchema, FeedSchema } from '../components'

export const getFeeds = os
  .route({
    method: 'GET',
    path: '/feeds',
    tags: ['Feeds'],
    summary: 'Get all feeds',
    description: 'Retrieve all RSS feed subscriptions for the authenticated user.',
    successDescription: 'A list of all feeds.',
  })
  .output(v.object({ feeds: v.array(FeedSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeeds = os
  .route({
    method: 'POST',
    path: '/feeds',
    tags: ['Feeds'],
    summary: 'Create a new feed',
    description:
      'Create a new RSS feed subscription. The feed will be periodically fetched and matching items will be imported as bookmarks.',
    successStatus: 201,
    successDescription: 'The created feed.',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      url: v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
      enabled: v.boolean(),
      importTags: v.optional(v.boolean(), false),
    }),
  )
  .output(FeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsFeedId = os
  .route({
    method: 'GET',
    path: '/feeds/{feedId}',
    tags: ['Feeds'],
    summary: 'Get a single feed',
    description: 'Retrieve a single RSS feed subscription by its ID.',
    successDescription: 'The requested feed.',
  })
  .input(v.object({ feedId: FeedIdSchema }))
  .output(FeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFeedsFeedId = os
  .route({
    method: 'DELETE',
    path: '/feeds/{feedId}',
    tags: ['Feeds'],
    summary: 'Delete a feed',
    description: 'Delete an RSS feed subscription. Previously imported bookmarks are not affected.',
    successStatus: 204,
    successDescription: 'No content — the feed was deleted successfully.',
  })
  .input(v.object({ feedId: FeedIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFeedsFeedId = os
  .route({
    method: 'PATCH',
    path: '/feeds/{feedId}',
    tags: ['Feeds'],
    summary: 'Update a feed',
    description: 'Update an RSS feed subscription. Only provided fields will be changed.',
    successDescription: 'The updated feed.',
  })
  .input(
    v.object({
      feedId: FeedIdSchema,
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(2000))),
      enabled: v.optional(v.boolean()),
      importTags: v.optional(v.boolean()),
    }),
  )
  .output(FeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedsFeedIdFetch = os
  .route({
    method: 'POST',
    path: '/feeds/{feedId}/fetch',
    tags: ['Feeds'],
    summary: 'Trigger a feed fetch',
    description:
      'Trigger an immediate fetch of the RSS feed. The fetch is enqueued and processed asynchronously.',
    successStatus: 204,
    successDescription: 'No content — the fetch has been enqueued.',
  })
  .input(v.object({ feedId: FeedIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
