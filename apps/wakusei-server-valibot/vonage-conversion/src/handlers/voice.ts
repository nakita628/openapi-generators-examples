import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      'message-id': v.string(),
      delivered: v.union([v.literal(true), v.literal(false), v.literal(0), v.literal(1)]),
      timestamp: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
