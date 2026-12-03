import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'sort_by?': type('string'),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type({ 'stories?': type(StorySchema).array() }))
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
    type({
      story_id: type('string'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      story_id: type('string'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      story_id: type('string'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ story_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
