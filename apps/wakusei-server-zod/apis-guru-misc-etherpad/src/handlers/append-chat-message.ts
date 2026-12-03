import { os } from '@orpc/server'
import * as z from 'zod'

export const getAppendChatMessage = os
  .route({
    method: 'GET',
    path: '/appendChatMessage',
    tags: ['pad'],
    summary: 'appends a chat message',
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      padID: z.string().exactOptional(),
      text: z.string().exactOptional(),
      authorID: z.string().exactOptional(),
      time: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({})
        .meta({ examples: [null] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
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
    z.object({
      padID: z.string().exactOptional(),
      text: z.string().exactOptional(),
      authorID: z.string().exactOptional(),
      time: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({})
        .meta({ examples: [null] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
