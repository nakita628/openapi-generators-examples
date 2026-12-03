import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetAuthorName = os
  .route({
    method: 'GET',
    path: '/getAuthorName',
    tags: ['author'],
    summary: 'Returns the Author Name of the author',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ authorID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            info: v.partial(
              v.object({
                colorId: v.string(),
                id: v.string(),
                name: v.string(),
                timestamp: v.pipe(v.number(), v.integer()),
              }),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetAuthorName = os
  .route({
    method: 'POST',
    path: '/getAuthorName',
    tags: ['author'],
    summary: 'Returns the Author Name of the author',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ authorID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            info: v.partial(
              v.object({
                colorId: v.string(),
                id: v.string(),
                name: v.string(),
                timestamp: v.pipe(v.number(), v.integer()),
              }),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
