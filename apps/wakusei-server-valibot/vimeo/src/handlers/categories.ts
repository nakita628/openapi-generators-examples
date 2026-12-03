import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      sort: v.optional(v.picklist(['last_video_featured_time', 'name'])),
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
  .input(v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }))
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
    v.object({
      category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
      sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'videos'])),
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
    v.object({
      category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
      sort: v.optional(v.picklist(['alphabetical', 'date', 'members', 'videos'])),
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
    v.object({
      category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      filter: v.optional(v.picklist(['conditional_featured', 'embeddable'])),
      filter_embeddable: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
      sort: v.optional(
        v.picklist([
          'alphabetical',
          'comments',
          'date',
          'duration',
          'featured',
          'likes',
          'plays',
          'relevant',
        ]),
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
    v.object({
      category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
      video_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [273576296] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
