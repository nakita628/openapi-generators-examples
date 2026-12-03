import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSms = os
  .route({
    method: 'POST',
    path: '/sms',
    tags: ['SMS Conversion'],
    summary: 'Tell Nexmo if your SMS message was successful',
    description:
      'Send a Conversion API request with information about the SMS message identified by `message-id`. Nexmo uses your conversion data and internal information about `message-id` to help improve our routing of messages in the future.',
  })
  .input(
    v.object({
      'message-id': v.string(),
      delivered: v.union([v.literal(true), v.literal(false), v.literal(0), v.literal(1)]),
      timestamp: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
