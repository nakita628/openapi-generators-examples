import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort_by: v.optional(v.optional(v.string(), 'date')),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ stories: v.array(StorySchema) })))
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
    v.object({
      story_id: v.string(),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      story_id: v.string(),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      story_id: v.string(),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .input(v.object({ story_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
