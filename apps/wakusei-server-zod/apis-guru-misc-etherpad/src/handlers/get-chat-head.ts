import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetChatHead = os
  .route({
    method: 'GET',
    path: '/getChatHead',
    tags: ['pad'],
    summary: 'returns the chatHead (chat-message) of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          chatHead: z
            .object({
              text: z.string().exactOptional(),
              time: z.int().exactOptional(),
              userId: z.string().exactOptional(),
              userName: z.string().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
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
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          chatHead: z
            .object({
              text: z.string().exactOptional(),
              time: z.int().exactOptional(),
              userId: z.string().exactOptional(),
              userName: z.string().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
