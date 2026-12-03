import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      phone_number: v.pipe(v.string(), v.metadata({ examples: ['+18665552368'] })),
      type: v.optional(v.picklist(['carrier', 'caller-name'])),
    }),
  )
  .output(v.partial(v.object({ data: NumberLookupRecordSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
