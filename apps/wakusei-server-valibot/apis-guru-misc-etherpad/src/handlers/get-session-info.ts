import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetSessionInfo = os
  .route({
    method: 'GET',
    path: '/getSessionInfo',
    tags: ['session'],
    summary: 'returns informations about a session',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ sessionID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            info: v.partial(
              v.object({
                authorID: v.string(),
                groupID: v.string(),
                id: v.string(),
                validUntil: v.pipe(v.number(), v.integer()),
              }),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetSessionInfo = os
  .route({
    method: 'POST',
    path: '/getSessionInfo',
    tags: ['session'],
    summary: 'returns informations about a session',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ sessionID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            info: v.partial(
              v.object({
                authorID: v.string(),
                groupID: v.string(),
                id: v.string(),
                validUntil: v.pipe(v.number(), v.integer()),
              }),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
