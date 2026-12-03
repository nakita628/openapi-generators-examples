import { os } from '@orpc/server'
import { type } from 'arktype'
import { FeeObjectSchema } from '../components'

export const postFeeCreated = os
  .route({
    method: 'POST',
    path: '/fee_created',
    summary: 'A pay in advance fee has been created',
    description: 'A pay in advance fee has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'fee.created'",
      object_type: "'fee'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      fee: FeeObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
