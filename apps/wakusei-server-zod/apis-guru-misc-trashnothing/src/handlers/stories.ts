import { os } from '@orpc/server'
import * as z from 'zod'
import { StorySchema } from '../components'

export const getStories = os
  .route({
    method: 'GET',
    path: '/stories',
    tags: ['stories'],
    summary: 'List stories',
    successDescription: 'The stories and paging data.',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(20)
        .exactOptional(),
      sort_by: z.string().default('date').exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(z.object({ stories: z.array(StorySchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStories = os
  .route({
    method: 'POST',
    path: '/stories',
    tags: ['stories'],
    summary: 'Submit a story',
    successDescription: 'The new story.',
  })
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoriesStoryId = os
  .route({
    method: 'GET',
    path: '/stories/{story_id}',
    tags: ['stories'],
    summary: 'Retrieve a story',
    successDescription: 'The story.',
  })
  .input(
    z.object({
      story_id: z.string(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStoriesStoryIdLike = os
  .route({
    method: 'PUT',
    path: '/stories/{story_id}/like',
    tags: ['stories'],
    summary: 'Like a story',
    successDescription: 'The updated story.',
  })
  .input(
    z.object({
      story_id: z.string(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStoriesStoryIdUnlike = os
  .route({
    method: 'PUT',
    path: '/stories/{story_id}/unlike',
    tags: ['stories'],
    summary: 'Unlike a story',
    successDescription: 'The updated story.',
  })
  .input(
    z.object({
      story_id: z.string(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoriesStoryIdViewed = os
  .route({
    method: 'POST',
    path: '/stories/{story_id}/viewed',
    tags: ['stories'],
    summary: 'Record story viewed',
    description:
      'Records every time a user views the full story (and not just a preview or snippet),',
    successDescription: 'Story view was recorded.',
  })
  .input(z.object({ story_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
