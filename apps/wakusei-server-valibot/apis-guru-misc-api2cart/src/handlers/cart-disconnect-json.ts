import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      delete_bridge: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ connection: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
