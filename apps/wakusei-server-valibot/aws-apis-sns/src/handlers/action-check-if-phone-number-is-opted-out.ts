import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCheckIfPhoneNumberIsOptedOut = os
  .route({
    method: 'GET',
    path: '/#Action=CheckIfPhoneNumberIsOptedOut',
    description:
      '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      phoneNumber: v.string(),
      Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCheckIfPhoneNumberIsOptedOut = os
  .route({
    method: 'POST',
    path: '/#Action=CheckIfPhoneNumberIsOptedOut',
    description:
      '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
