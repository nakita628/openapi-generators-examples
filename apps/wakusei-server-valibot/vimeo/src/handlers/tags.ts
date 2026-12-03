import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTagsWord = os
  .route({
    method: 'GET',
    path: '/tags/{word}',
    tags: ['Tags\\Essentials'],
    summary: 'Get a specific tag',
    description: 'This method gets a specific tag from all available tags.',
    successDescription: 'The tag was returned.',
  })
  .input(v.object({ word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })) }))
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
    v.object({
      word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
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
      sort: v.optional(v.picklist(['created_time', 'duration', 'name'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
