import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'message-id': type('string'),
      delivered: type('true | false | 0 | 1'),
      timestamp: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
