import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListAllGroups = os
  .route({
    method: 'GET',
    path: '/listAllGroups',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ groupIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAllGroups = os
  .route({
    method: 'POST',
    path: '/listAllGroups',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ groupIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
