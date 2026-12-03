import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionOptInPhoneNumber = os
  .route({
    method: 'GET',
    path: '/#Action=OptInPhoneNumber',
    description:
      '<p>Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number.</p> <p>You can opt in a phone number only once every 30 days.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      phoneNumber: v.string(),
      Action: v.literal('OptInPhoneNumber'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('OptInPhoneNumber'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
