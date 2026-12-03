import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ feeds: z.array(FeedSchema) }))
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
    z.object({
      name: z.string().min(1).max(100),
      url: z.url().max(2000),
      enabled: z.boolean(),
      importTags: z.boolean().default(false).exactOptional(),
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
  .input(z.object({ feedId: FeedIdSchema }))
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
  .input(z.object({ feedId: FeedIdSchema }))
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
    z.object({
      feedId: FeedIdSchema,
      name: z.string().min(1).max(100).exactOptional(),
      url: z.url().max(2000).exactOptional(),
      enabled: z.boolean().exactOptional(),
      importTags: z.boolean().exactOptional(),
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
  .input(z.object({ feedId: FeedIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
