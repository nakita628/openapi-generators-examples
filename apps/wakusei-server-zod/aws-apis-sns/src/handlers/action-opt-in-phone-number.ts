import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionOptInPhoneNumber = os
  .route({
    method: 'GET',
    path: '/#Action=OptInPhoneNumber',
    description:
      '<p>Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number.</p> <p>You can opt in a phone number only once every 30 days.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      phoneNumber: z.string(),
      Action: z.literal('OptInPhoneNumber'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionOptInPhoneNumber = os
  .route({
    method: 'POST',
    path: '/#Action=OptInPhoneNumber',
    description:
      '<p>Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number.</p> <p>You can opt in a phone number only once every 30 days.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('OptInPhoneNumber'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
