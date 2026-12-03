import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.string(),
      params: v.optional(v.optional(v.string(), 'id,email,first_name,last_name')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: CustomerSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
