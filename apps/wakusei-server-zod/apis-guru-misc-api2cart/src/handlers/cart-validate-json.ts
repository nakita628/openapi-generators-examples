import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartValidateJson = os
  .route({
    method: 'GET',
    path: '/cart.validate.json',
    tags: ['cart'],
    description:
      'Check store availability, bridge connection for the downloadable carts, identify DB prefix, validate API accesses for API carts.',
    successDescription: 'successful operation',
  })
  .input(z.object({ validate_version: z.stringbool().default(false).exactOptional() }))
  .output(
    z.object({
      result: z.object({ status: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
