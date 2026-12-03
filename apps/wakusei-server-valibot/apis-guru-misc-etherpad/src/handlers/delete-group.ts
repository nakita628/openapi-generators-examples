import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDeleteGroup = os
  .route({
    method: 'GET',
    path: '/deleteGroup',
    tags: ['group'],
    summary: 'deletes a group',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeleteGroup = os
  .route({
    method: 'POST',
    path: '/deleteGroup',
    tags: ['group'],
    summary: 'deletes a group',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
