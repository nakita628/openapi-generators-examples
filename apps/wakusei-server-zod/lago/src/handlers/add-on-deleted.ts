import { os } from '@orpc/server'
import * as z from 'zod'
import { AddOnObjectSchema } from '../components'

export const postAddOnDeleted = os
  .route({
    method: 'POST',
    path: '/add_on_deleted',
    summary: 'An add-on has been deleted',
    description: 'An add-on has been deleted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('add_on.deleted'),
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
