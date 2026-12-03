import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteCartDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/cart.delete.json',
    tags: ['cart'],
    description: 'Remove store from API2Cart',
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
          'true',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ store: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
