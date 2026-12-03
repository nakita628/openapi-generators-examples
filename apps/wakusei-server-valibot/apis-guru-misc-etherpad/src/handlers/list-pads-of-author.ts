import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListPadsOfAuthor = os
  .route({
    method: 'GET',
    path: '/listPadsOfAuthor',
    tags: ['author'],
    summary: 'returns an array of all pads this author contributed to',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ authorID: v.optional(v.string()) }))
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

export const postListPadsOfAuthor = os
  .route({
    method: 'POST',
    path: '/listPadsOfAuthor',
    tags: ['author'],
    summary: 'returns an array of all pads this author contributed to',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ authorID: v.optional(v.string()) }))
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
