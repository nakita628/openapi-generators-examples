import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerSchema } from '../components'

export const getCustomerInfoJson = os
  .route({
    method: 'GET',
    path: '/customer.info.json',
    tags: ['customer'],
    description: "Get customers' details from store.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      params: z.string().default('id,email,first_name,last_name').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: CustomerSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
