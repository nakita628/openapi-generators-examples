import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCartCouponCountJson = os
  .route({
    method: 'GET',
    path: '/cart.coupon.count.json',
    tags: ['cart'],
    description: 'Get cart coupons count.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      store_id: v.optional(v.string()),
      date_start_from: v.optional(v.string()),
      date_start_to: v.optional(v.string()),
      date_end_from: v.optional(v.string()),
      date_end_to: v.optional(v.string()),
      avail: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ coupons_count: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
