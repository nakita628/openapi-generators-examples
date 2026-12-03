import { os } from '@orpc/server'
import * as v from 'valibot'
import { PhoneValidateResponseSchema } from '../components'

export const getPhoneValidate = os
  .route({
    method: 'GET',
    path: '/phone-validate',
    tags: ['Data Tools'],
    summary: 'Phone Validate',
    description: 'Parse, validate and get location information about a phone number',
  })
  .input(
    v.object({
      number: v.string(),
      'country-code': v.optional(v.string()),
      ip: v.optional(v.string()),
    }),
  )
  .output(PhoneValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
