import { os } from '@orpc/server'
import * as z from 'zod'

export const postBasketLiveShippingServiceCreateJson = os
  .route({
    method: 'POST',
    path: '/basket.live_shipping_service.create.json',
    tags: ['basket'],
    description: 'Create live shipping rate service. (Beta)',
    successDescription: 'successful operation',
  })
  .input(z.object({ store_id: z.string().exactOptional(), name: z.string(), callback: z.string() }))
  .output(
    z.object({
      result: z.object({ id: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
