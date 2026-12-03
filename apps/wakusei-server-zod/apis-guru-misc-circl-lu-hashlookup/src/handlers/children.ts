import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      sha1: z.string(),
      count: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cursor: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
