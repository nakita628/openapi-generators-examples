import { os } from '@orpc/server'
import * as z from 'zod'

export const getCustomerFindJson = os
  .route({
    method: 'GET',
    path: '/customer.find.json',
    tags: ['customer'],
    description: 'Find customers in store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      find_value: z.string(),
      find_where: z.string().default('email').exactOptional(),
      find_params: z.string().default('whole_words').exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          email: z.string().exactOptional(),
          first_name: z.string().exactOptional(),
          id: z.string().exactOptional(),
          last_name: z.string().exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
