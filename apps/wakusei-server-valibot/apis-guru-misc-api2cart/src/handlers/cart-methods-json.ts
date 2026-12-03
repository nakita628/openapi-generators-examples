import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCartMethodsJson = os
  .route({
    method: 'GET',
    path: '/cart.methods.json',
    tags: ['cart'],
    description: 'Get list of cart methods',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ method: v.array(v.string()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
