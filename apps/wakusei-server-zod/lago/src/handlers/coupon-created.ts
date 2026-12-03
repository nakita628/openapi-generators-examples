import { os } from '@orpc/server'
import * as z from 'zod'
import { CouponObjectSchema } from '../components'

export const postCouponCreated = os
  .route({
    method: 'POST',
    path: '/coupon_created',
    summary: 'A new coupon has been created',
    description: 'A new coupon has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('coupon.created'),
      object_type: z.literal('coupon'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      coupon: CouponObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
