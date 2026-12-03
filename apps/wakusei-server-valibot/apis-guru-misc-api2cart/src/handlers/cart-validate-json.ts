import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      validate_version: v.optional(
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
        result: v.partial(v.object({ status: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
