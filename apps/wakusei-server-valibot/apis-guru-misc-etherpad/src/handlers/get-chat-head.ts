import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetChatHead = os
  .route({
    method: 'GET',
    path: '/getChatHead',
    tags: ['pad'],
    summary: 'returns the chatHead (chat-message) of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            chatHead: v.partial(
              v.object({
                text: v.string(),
                time: v.pipe(v.number(), v.integer()),
                userId: v.string(),
                userName: v.string(),
              }),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetChatHead = os
  .route({
    method: 'POST',
    path: '/getChatHead',
    tags: ['pad'],
    summary: 'returns the chatHead (chat-message) of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            chatHead: v.partial(
              v.object({
                text: v.string(),
                time: v.pipe(v.number(), v.integer()),
                userId: v.string(),
                userName: v.string(),
              }),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
