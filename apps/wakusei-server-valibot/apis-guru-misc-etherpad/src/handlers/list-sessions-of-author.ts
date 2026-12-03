import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListSessionsOfAuthor = os
  .route({
    method: 'GET',
    path: '/listSessionsOfAuthor',
    tags: ['author'],
    summary: 'returns all sessions of an author',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ authorID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            sessions: v.array(
              v.partial(
                v.object({
                  authorID: v.string(),
                  groupID: v.string(),
                  id: v.string(),
                  validUntil: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListSessionsOfAuthor = os
  .route({
    method: 'POST',
    path: '/listSessionsOfAuthor',
    tags: ['author'],
    summary: 'returns all sessions of an author',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ authorID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            sessions: v.array(
              v.partial(
                v.object({
                  authorID: v.string(),
                  groupID: v.string(),
                  id: v.string(),
                  validUntil: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
