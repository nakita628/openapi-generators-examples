import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreateAuthor = os
  .route({
    method: 'GET',
    path: '/createAuthor',
    tags: ['author'],
    summary: 'creates a new author',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ name: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ authorID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateAuthor = os
  .route({
    method: 'POST',
    path: '/createAuthor',
    tags: ['author'],
    summary: 'creates a new author',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ name: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ authorID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
