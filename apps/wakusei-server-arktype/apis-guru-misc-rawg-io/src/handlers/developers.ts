import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeveloperSchema, DeveloperSingleSchema } from '../components'

export const getDevelopers = os
  .route({
    method: 'GET',
    path: '/developers',
    tags: ['developers'],
    summary: 'Get a list of game developers.',
  })
  .input(
    type({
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
      results: type(DeveloperSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevelopersId = os
  .route({
    method: 'GET',
    path: '/developers/{id}',
    tags: ['developers'],
    summary: 'Get details of the developer.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeveloperSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
