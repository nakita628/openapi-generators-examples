import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ to: type('string'), 'message?': type('string'), 'base64_message?': type('string') }),
  )
  .output(type('unknown'))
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
