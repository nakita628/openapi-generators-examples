import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetChatHistory = os
  .route({
    method: 'GET',
    path: '/getChatHistory',
    tags: ['pad'],
    summary: 'returns the chat history',
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      padID: z.string().exactOptional(),
      start: z.string().exactOptional(),
      end: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          messages: z
            .array(
              z.object({
                text: z.string().exactOptional(),
                time: z.int().exactOptional(),
                userId: z.string().exactOptional(),
                userName: z.string().exactOptional(),
              }),
            )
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

export const postGetChatHistory = os
  .route({
    method: 'POST',
    path: '/getChatHistory',
    tags: ['pad'],
    summary: 'returns the chat history',
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      padID: z.string().exactOptional(),
      start: z.string().exactOptional(),
      end: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          messages: z
            .array(
              z.object({
                text: z.string().exactOptional(),
                time: z.int().exactOptional(),
                userId: z.string().exactOptional(),
                userName: z.string().exactOptional(),
              }),
            )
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
