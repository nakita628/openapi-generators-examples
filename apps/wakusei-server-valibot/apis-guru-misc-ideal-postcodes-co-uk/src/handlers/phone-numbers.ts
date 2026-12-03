import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ api_key: ApiKeyParamSchema, query: v.string() }))
  .output(PhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
