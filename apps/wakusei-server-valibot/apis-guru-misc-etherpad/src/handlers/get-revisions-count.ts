import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetRevisionsCount = os
  .route({
    method: 'GET',
    path: '/getRevisionsCount',
    tags: ['pad'],
    summary: 'returns the number of revisions of this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ revisions: v.pipe(v.number(), v.integer()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetRevisionsCount = os
  .route({
    method: 'POST',
    path: '/getRevisionsCount',
    tags: ['pad'],
    summary: 'returns the number of revisions of this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ revisions: v.pipe(v.number(), v.integer()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
