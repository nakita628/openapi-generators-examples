import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetLastEdited = os
  .route({
    method: 'GET',
    path: '/getLastEdited',
    tags: ['pad'],
    summary: 'returns the timestamp of the last revision of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ lastEdited: v.pipe(v.number(), v.integer()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetLastEdited = os
  .route({
    method: 'POST',
    path: '/getLastEdited',
    tags: ['pad'],
    summary: 'returns the timestamp of the last revision of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ lastEdited: v.pipe(v.number(), v.integer()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
