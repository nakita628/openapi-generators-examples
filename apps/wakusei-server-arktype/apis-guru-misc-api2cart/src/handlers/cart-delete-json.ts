import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCartDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/cart.delete.json',
    tags: ['cart'],
    description: 'Remove store from API2Cart',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'delete_bridge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'store?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
