import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTagsWord = os
  .route({
    method: 'GET',
    path: '/tags/{word}',
    tags: ['Tags\\Essentials'],
    summary: 'Get a specific tag',
    description: 'This method gets a specific tag from all available tags.',
    successDescription: 'The tag was returned.',
  })
  .input(type({ word: type('string') }))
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
    type({
      word: type('string'),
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
      'sort?': type("'created_time' | 'duration' | 'name'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
