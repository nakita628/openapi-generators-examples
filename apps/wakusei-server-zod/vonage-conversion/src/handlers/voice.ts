import { os } from '@orpc/server'
import * as z from 'zod'

export const postVoice = os
  .route({
    method: 'POST',
    path: '/voice',
    tags: ['Voice Conversion'],
    summary: 'Tell Nexmo if your voice call was successful',
    description:
      'Send a Conversion API request with information about the Call or Text-To-Speech identified by `message-id`. Nexmo uses your conversion data and internal information about `message-id` to help improve our routing of messages in the future.',
  })
  .input(
    z.object({
      'message-id': z.string(),
      delivered: z.union([z.literal(true), z.literal(false), z.literal(0), z.literal(1)]),
      timestamp: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
