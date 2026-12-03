import { os } from '@orpc/server'
import { type } from 'arktype'
import { PhoneValidateResponseSchema } from '../components'

export const getPhoneValidate = os
  .route({
    method: 'GET',
    path: '/phone-validate',
    tags: ['Data Tools'],
    summary: 'Phone Validate',
    description: 'Parse, validate and get location information about a phone number',
  })
  .input(type({ number: type('string'), 'country-code?': type('string'), 'ip?': type('string') }))
  .output(PhoneValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
