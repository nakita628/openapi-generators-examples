import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiKeyParamSchema, PhoneNumberResponseSchema } from '../components'

export const getPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/phone_numbers',
    tags: ['Phone Numbers'],
    summary: 'Phone Number Validation',
    description: 'Query for and validate phone numbers.\n',
    successDescription: 'Success',
  })
  .input(type({ api_key: ApiKeyParamSchema, query: type('string') }))
  .output(PhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
