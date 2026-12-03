import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderSchema } from '../components'

export const getOrderInfoJson = os
  .route({
    method: 'GET',
    path: '/order.info.json',
    tags: ['order'],
    description: 'Info about a specific order by ID',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'order_id?': type('string'),
      'id?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
      'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({ 'result?': OrderSchema, 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
