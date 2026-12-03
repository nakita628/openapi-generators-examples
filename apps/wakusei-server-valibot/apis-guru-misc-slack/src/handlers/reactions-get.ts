import { os } from '@orpc/server'
import * as v from 'valibot'

export const getReactionsGet = os
  .route({
    method: 'GET',
    path: '/reactions.get',
    tags: ['reactions'],
    description: 'Gets reactions for an item.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.string(),
      channel: v.optional(v.string()),
      file: v.optional(v.string()),
      file_comment: v.optional(v.string()),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timestamp: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(v.object({}), v.description('Schema for successful response from reactions.get method')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
