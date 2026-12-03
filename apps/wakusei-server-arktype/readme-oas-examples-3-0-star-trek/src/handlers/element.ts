import { os } from '@orpc/server'
import { type } from 'arktype'
import { ElementBaseResponseSchema, ElementFullResponseSchema } from '../components'

export const getElement = os
  .route({
    method: 'GET',
    path: '/element',
    tags: ['Element'],
    description: 'Retrival of a single element',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(ElementFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getElementSearch = os
  .route({
    method: 'GET',
    path: '/element/search',
    tags: ['Element'],
    description: 'Pagination over elements',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': type('string'),
    }),
  )
  .output(ElementBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postElementSearch = os
  .route({
    method: 'POST',
    path: '/element/search',
    tags: ['Element'],
    description: 'Searching elements',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
      'apiKey?': type('string'),
    }),
  )
  .output(ElementBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
