import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreateGroup = os
  .route({
    method: 'GET',
    path: '/createGroup',
    tags: ['group'],
    summary: 'creates a new group',
    successDescription: 'ok (code 0)',
  })
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ groupID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateGroup = os
  .route({
    method: 'POST',
    path: '/createGroup',
    tags: ['group'],
    summary: 'creates a new group',
    successDescription: 'ok (code 0)',
  })
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ groupID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
