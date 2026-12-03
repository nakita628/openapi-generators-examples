import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('add_on.updated'),
      object_type: v.literal('add_on'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      add_on: AddOnObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
