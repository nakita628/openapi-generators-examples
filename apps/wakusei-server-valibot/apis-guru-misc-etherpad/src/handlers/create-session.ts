import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreateSession = os
  .route({
    method: 'GET',
    path: '/createSession',
    tags: ['session'],
    summary: 'creates a new session. validUntil is an unix timestamp in seconds',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      groupID: v.optional(v.string()),
      authorID: v.optional(v.string()),
      validUntil: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ sessionID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateSession = os
  .route({
    method: 'POST',
    path: '/createSession',
    tags: ['session'],
    summary: 'creates a new session. validUntil is an unix timestamp in seconds',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      groupID: v.optional(v.string()),
      authorID: v.optional(v.string()),
      validUntil: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ sessionID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
