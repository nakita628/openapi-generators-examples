import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetChatHistory = os
  .route({
    method: 'GET',
    path: '/getChatHistory',
    tags: ['pad'],
    summary: 'returns the chat history',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      padID: v.optional(v.string()),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            messages: v.array(
              v.partial(
                v.object({
                  text: v.string(),
                  time: v.pipe(v.number(), v.integer()),
                  userId: v.string(),
                  userName: v.string(),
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

export const postGetChatHistory = os
  .route({
    method: 'POST',
    path: '/getChatHistory',
    tags: ['pad'],
    summary: 'returns the chat history',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      padID: v.optional(v.string()),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            messages: v.array(
              v.partial(
                v.object({
                  text: v.string(),
                  time: v.pipe(v.number(), v.integer()),
                  userId: v.string(),
                  userName: v.string(),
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
