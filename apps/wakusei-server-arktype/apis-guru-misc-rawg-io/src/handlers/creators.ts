import { os } from '@orpc/server'
import { type } from 'arktype'
import { PersonSchema, PersonSingleSchema } from '../components'

export const getCreators = os
  .route({
    method: 'GET',
    path: '/creators',
    tags: ['creators'],
    summary: 'Get a list of game creators.',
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
      results: type(PersonSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreatorsId = os
  .route({
    method: 'GET',
    path: '/creators/{id}',
    tags: ['creators'],
    summary: 'Get details of the creator.',
  })
  .input(type({ id: type('string') }))
  .output(PersonSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
