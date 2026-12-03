import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteBasketLiveShippingServiceDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/basket.live_shipping_service.delete.json',
    tags: ['basket'],
    description: 'Delete live shipping rate service. (Beta)',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
