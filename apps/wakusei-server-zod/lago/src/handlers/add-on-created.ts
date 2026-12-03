import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('add_on.created'),
      object_type: z.literal('add_on'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      add_on: AddOnObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
