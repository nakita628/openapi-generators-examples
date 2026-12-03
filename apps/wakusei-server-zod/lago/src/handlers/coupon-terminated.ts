import { os } from '@orpc/server'
import * as z from 'zod'
import { CouponObjectSchema } from '../components'

export const postCouponTerminated = os
  .route({
    method: 'POST',
    path: '/coupon_terminated',
    summary: 'A coupon has been terminated',
    description: 'A coupon has been terminated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('coupon.terminated'),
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
