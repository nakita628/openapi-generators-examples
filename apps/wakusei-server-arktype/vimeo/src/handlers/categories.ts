import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Categories\\Essentials'],
    summary: 'Get all categories',
    description: 'This method gets all existing categories.',
    successDescription: 'The categories were returned.',
  })
  .input(
    type({
      'direction?': type("'asc' | 'desc'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type("'last_video_featured_time' | 'name'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategory = os
  .route({
    method: 'GET',
    path: '/categories/{category}',
    tags: ['Categories\\Essentials'],
    summary: 'Get a specific category',
    description: 'This method gets a single category.',
    successDescription: 'The category was returned.',
  })
  .input(type({ category: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryChannels = os
  .route({
    method: 'GET',
    path: '/categories/{category}/channels',
    tags: ['Categories\\Channels'],
    summary: 'Get all the channels in a category',
    description: 'This method gets all the channels that belong to a category.',
    successDescription: 'The channels were returned.',
  })
  .input(
    type({
      category: type('string'),
      'direction?': type("'asc' | 'desc'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'query?': type('string'),
      'sort?': type("'alphabetical' | 'date' | 'followers' | 'videos'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryGroups = os
  .route({
    method: 'GET',
    path: '/categories/{category}/groups',
    tags: ['Categories\\Groups'],
    summary: 'Get all the groups in a category',
    description: 'This method gets all the groups that belong to a category.',
    successDescription: 'The groups were returned.',
  })
  .input(
    type({
      category: type('string'),
      'direction?': type("'asc' | 'desc'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'query?': type('string'),
      'sort?': type("'alphabetical' | 'date' | 'members' | 'videos'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryVideos = os
  .route({
    method: 'GET',
    path: '/categories/{category}/videos',
    tags: ['Categories\\Videos'],
    summary: 'Get all the videos in a category',
    description: 'This method gets all the videos that belong to a category.',
    successDescription: 'The videos were returned.',
  })
  .input(
    type({
      category: type('string'),
      'direction?': type("'asc' | 'desc'"),
      'filter?': type("'conditional_featured' | 'embeddable'"),
      'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'query?': type('string'),
      'sort?': type(
        "'alphabetical' | 'comments' | 'date' | 'duration' | 'featured' | 'likes' | 'plays' | 'relevant'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryVideosVideoId = os
  .route({
    method: 'GET',
    path: '/categories/{category}/videos/{video_id}',
    tags: ['Categories\\Videos'],
    summary: 'Check for a video in a category',
    description:
      'This method gets a single video from a category. Use it to determine whether the video belongs to the category.',
    successDescription: 'The video belongs to the category.',
  })
  .input(
    type({
      category: type('string'),
      video_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
