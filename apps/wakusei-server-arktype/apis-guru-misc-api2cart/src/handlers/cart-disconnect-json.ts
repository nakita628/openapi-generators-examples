import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartDisconnectJson = os
  .route({
    method: 'GET',
    path: '/cart.disconnect.json',
    tags: ['cart'],
    description: 'Disconnect with the store and clear store session data.',
    deprecated: true,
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
      'result?': type({ 'connection?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
