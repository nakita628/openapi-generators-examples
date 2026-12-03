import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddOnObjectSchema } from '../components'

export const postAddOnCreated = os
  .route({
    method: 'POST',
    path: '/add_on_created',
    summary: 'A new add-on has been created',
    description: 'A new add-on has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'add_on.created'",
      object_type: "'add_on'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      add_on: AddOnObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
