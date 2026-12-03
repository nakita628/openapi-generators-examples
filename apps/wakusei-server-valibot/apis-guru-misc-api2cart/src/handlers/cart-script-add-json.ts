import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCartScriptAddJson = os
  .route({
    method: 'POST',
    path: '/cart.script.add.json',
    tags: ['cart'],
    description: 'Add new script to the storefront',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      html: v.optional(v.string()),
      src: v.optional(v.string()),
      load_method: v.optional(v.string()),
      scope: v.optional(v.optional(v.string(), 'storefront')),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ script_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
