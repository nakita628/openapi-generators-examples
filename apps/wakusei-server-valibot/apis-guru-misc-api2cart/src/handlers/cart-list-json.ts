import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCartListJson = os
  .route({
    method: 'GET',
    path: '/cart.list.json',
    tags: ['cart'],
    description: 'Get list of supported carts',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            supported_carts: v.array(
              v.partial(
                v.object({
                  cart_id: v.string(),
                  cart_name: v.string(),
                  cart_versions: v.string(),
                  params: v.array(v.string()),
                }),
              ),
            ),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
