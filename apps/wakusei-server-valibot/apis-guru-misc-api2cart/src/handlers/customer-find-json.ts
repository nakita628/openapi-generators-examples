import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCustomerFindJson = os
  .route({
    method: 'GET',
    path: '/customer.find.json',
    tags: ['customer'],
    description: 'Find customers in store.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.optional(v.string(), 'email')),
      find_params: v.optional(v.optional(v.string(), 'whole_words')),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            email: v.string(),
            first_name: v.string(),
            id: v.string(),
            last_name: v.string(),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
