import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCustomerGroupAddJson = os
  .route({
    method: 'POST',
    path: '/customer.group.add.json',
    tags: ['customer'],
    description: 'Create customer group.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      name: v.string(),
      store_id: v.optional(v.string()),
      stores_ids: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.object({}),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
