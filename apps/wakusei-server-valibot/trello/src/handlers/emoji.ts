import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmojiSchema } from '../components'

export const getEmoji = os
  .route({
    method: 'GET',
    path: '/emoji',
    summary: 'List available Emoji',
    description: 'List available Emoji',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locale: v.optional(v.string()),
      spritesheets: v.optional(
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
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
