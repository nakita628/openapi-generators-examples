import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAppendChatMessage = os
  .route({
    method: 'GET',
    path: '/appendChatMessage',
    tags: ['pad'],
    summary: 'appends a chat message',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      padID: v.optional(v.string()),
      text: v.optional(v.string()),
      authorID: v.optional(v.string()),
      time: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppendChatMessage = os
  .route({
    method: 'POST',
    path: '/appendChatMessage',
    tags: ['pad'],
    summary: 'appends a chat message',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      padID: v.optional(v.string()),
      text: v.optional(v.string()),
      authorID: v.optional(v.string()),
      time: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
