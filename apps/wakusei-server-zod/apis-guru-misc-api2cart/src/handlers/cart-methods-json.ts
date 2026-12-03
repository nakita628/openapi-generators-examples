import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartMethodsJson = os
  .route({
    method: 'GET',
    path: '/cart.methods.json',
    tags: ['cart'],
    description: 'Get list of cart methods',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z.object({ method: z.array(z.string()).exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
