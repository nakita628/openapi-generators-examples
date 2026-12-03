import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListAuthorsOfPad = os
  .route({
    method: 'GET',
    path: '/listAuthorsOfPad',
    tags: ['pad'],
    summary: 'returns an array of authors who contributed to this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ authorIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAuthorsOfPad = os
  .route({
    method: 'POST',
    path: '/listAuthorsOfPad',
    tags: ['pad'],
    summary: 'returns an array of authors who contributed to this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ authorIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
