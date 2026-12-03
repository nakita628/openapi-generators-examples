import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z.enum(['last_video_featured_time', 'name']).exactOptional(),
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
  .input(z.object({ category: z.string().meta({ examples: ['animation'] }) }))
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
    z.object({
      category: z.string().meta({ examples: ['animation'] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date', 'followers', 'videos']).exactOptional(),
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
    z.object({
      category: z.string().meta({ examples: ['animation'] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date', 'members', 'videos']).exactOptional(),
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
    z.object({
      category: z.string().meta({ examples: ['animation'] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.enum(['conditional_featured', 'embeddable']).exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z
        .enum([
          'alphabetical',
          'comments',
          'date',
          'duration',
          'featured',
          'likes',
          'plays',
          'relevant',
        ])
        .exactOptional(),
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
    z.object({
      category: z.string().meta({ examples: ['animation'] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [273576296] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
