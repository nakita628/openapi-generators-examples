import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      to: z.string(),
      message: z.string().exactOptional(),
      base64_message: z.string().exactOptional(),
    }),
  )
  .output(z.any())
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
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
