import { os } from '@orpc/server'
import { type } from 'arktype'

export const getChildrenSha1CountCursor = os
  .route({
    method: 'GET',
    path: '/children/{sha1}/{count}/{cursor}',
    tags: ['default'],
    description:
      'Return children from a given SHA1.  A number of element to return and an offset must be given. If not set it will be the 100 first elements. A cursor must be given to paginate over. The starting cursor is 0.',
    successDescription: 'Success',
  })
  .input(
    type({
      sha1: type('string'),
      count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cursor: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
