import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBasketLiveShippingServiceCreateJson = os
  .route({
    method: 'POST',
    path: '/basket.live_shipping_service.create.json',
    tags: ['basket'],
    description: 'Create live shipping rate service. (Beta)',
    successDescription: 'successful operation',
  })
  .input(v.object({ store_id: v.optional(v.string()), name: v.string(), callback: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
