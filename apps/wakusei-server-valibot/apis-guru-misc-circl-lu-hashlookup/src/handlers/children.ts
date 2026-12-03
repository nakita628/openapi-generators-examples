import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      sha1: v.string(),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
