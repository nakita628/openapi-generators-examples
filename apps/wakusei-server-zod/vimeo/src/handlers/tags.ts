import { os } from '@orpc/server'
import * as z from 'zod'

export const getTagsWord = os
  .route({
    method: 'GET',
    path: '/tags/{word}',
    tags: ['Tags\\Essentials'],
    summary: 'Get a specific tag',
    description: 'This method gets a specific tag from all available tags.',
    successDescription: 'The tag was returned.',
  })
  .input(z.object({ word: z.string().meta({ examples: ['awesome'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsWordVideos = os
  .route({
    method: 'GET',
    path: '/tags/{word}/videos',
    tags: ['Videos\\Tags'],
    summary: 'Get all the videos with a specific tag',
    description: 'This method returns all the videos associated with the specified tag.',
    successDescription: 'The videos were returned.',
  })
  .input(
    z.object({
      word: z.string().meta({ examples: ['awesome'] }),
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
      sort: z.enum(['created_time', 'duration', 'name']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
