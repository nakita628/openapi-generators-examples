import { os } from '@orpc/server'
import { type } from 'arktype'
import { NumberLookupRecordSchema } from '../components'

export const getNumberLookupPhoneNumber = os
  .route({
    method: 'GET',
    path: '/number_lookup/{phone_number}',
    tags: ['Number Lookup'],
    summary: 'Lookup phone number data',
    description: 'Returns information about the provided phone number.',
    successDescription: 'Successful response',
  })
  .input(type({ phone_number: type('string'), 'type?': type("'carrier' | 'caller-name'") }))
  .output(type({ 'data?': NumberLookupRecordSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
