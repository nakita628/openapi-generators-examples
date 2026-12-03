import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartValidateJson = os
  .route({
    method: 'GET',
    path: '/cart.validate.json',
    tags: ['cart'],
    description:
      'Check store availability, bridge connection for the downloadable carts, identify DB prefix, validate API accesses for API carts.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'validate_version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'status?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
