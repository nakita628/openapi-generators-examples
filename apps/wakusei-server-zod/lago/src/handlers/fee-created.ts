import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('fee.created'),
      object_type: z.literal('fee'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      fee: FeeObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
