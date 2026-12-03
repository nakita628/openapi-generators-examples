import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListPads = os
  .route({
    method: 'GET',
    path: '/listPads',
    tags: ['group'],
    summary: 'returns all pads of this group',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ padIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListPads = os
  .route({
    method: 'POST',
    path: '/listPads',
    tags: ['group'],
    summary: 'returns all pads of this group',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ padIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
