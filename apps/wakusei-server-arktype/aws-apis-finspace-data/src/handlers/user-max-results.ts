import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListUsersResponseSchema } from '../components'

export const getUserMaxResults = os
  .route({
    method: 'GET',
    path: '/user#maxResults',
    description: 'Lists all available user accounts in FinSpace.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      maxResults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
