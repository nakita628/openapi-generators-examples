import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserListSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users', summary: 'List Users' })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'order?': type("'asc' | 'desc'"),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      '_embedded?': type({
        'data?': type({
          'users?': type(UserListSchema)
            .array()
            .describe('List of users matching the provided filter'),
        }),
      }),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'next?': type({ 'href?': 'string' }),
        'prev?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'cursor?': type('string').describe('Current cursor'),
      'page_size?': type('number.integer').describe('The number of results returned on this page'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
