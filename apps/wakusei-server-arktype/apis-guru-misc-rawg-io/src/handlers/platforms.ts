import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlatformParentSingleSchema, PlatformSchema, PlatformSingleSchema } from '../components'

export const getPlatforms = os
  .route({
    method: 'GET',
    path: '/platforms',
    tags: ['platforms'],
    summary: 'Get a list of video game platforms.',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PlatformSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformsListsParents = os
  .route({
    method: 'GET',
    path: '/platforms/lists/parents',
    tags: ['platforms'],
    summary: 'Get a list of parent platforms.',
    description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PlatformParentSingleSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformsId = os
  .route({
    method: 'GET',
    path: '/platforms/{id}',
    tags: ['platforms'],
    summary: 'Get details of the platform.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PlatformSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
