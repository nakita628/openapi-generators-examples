import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'locale?': type('string'),
      'spritesheets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
