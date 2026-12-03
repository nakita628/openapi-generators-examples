import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddOnObjectSchema } from '../components'

export const postAddOnUpdated = os
  .route({
    method: 'POST',
    path: '/add_on_updated',
    summary: 'An add-on has been updated',
    description: 'An add-on has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'add_on.updated'",
      object_type: "'add_on'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      add_on: AddOnObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
