import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      phone_number: z.string().meta({ examples: ['+18665552368'] }),
      type: z.enum(['carrier', 'caller-name']).exactOptional(),
    }),
  )
  .output(z.object({ data: NumberLookupRecordSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
