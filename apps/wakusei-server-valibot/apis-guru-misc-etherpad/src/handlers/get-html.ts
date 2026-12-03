import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetHTML = os
  .route({
    method: 'GET',
    path: '/getHTML',
    tags: ['pad'],
    summary: 'returns the text of a pad formatted as HTML',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ html: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetHTML = os
  .route({
    method: 'POST',
    path: '/getHTML',
    tags: ['pad'],
    summary: 'returns the text of a pad formatted as HTML',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ html: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
