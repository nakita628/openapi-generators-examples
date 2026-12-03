import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      number: z.string(),
      'country-code': z.string().exactOptional(),
      ip: z.string().exactOptional(),
    }),
  )
  .output(PhoneValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
