import { os } from '@orpc/server'
import * as v from 'valibot'
import { TwilioMessageRequestSchema } from '../components'

export const getTwilio = os
  .route({
    method: 'GET',
    path: '/twilio',
    tags: ['twilio'],
    summary: 'Twilio Message Get',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      to: v.string(),
      message: v.optional(v.string()),
      base64_message: v.optional(v.string()),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTwilio = os
  .route({
    method: 'POST',
    path: '/twilio',
    tags: ['twilio'],
    summary: 'Twilio Message Post',
    successDescription: 'Successful Response',
  })
  .input(TwilioMessageRequestSchema)
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
