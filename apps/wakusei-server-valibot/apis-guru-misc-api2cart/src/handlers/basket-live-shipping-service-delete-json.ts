import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteBasketLiveShippingServiceDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/basket.live_shipping_service.delete.json',
    tags: ['basket'],
    description: 'Delete live shipping rate service. (Beta)',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ status: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
