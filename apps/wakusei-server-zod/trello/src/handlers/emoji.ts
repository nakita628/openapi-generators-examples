import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      locale: z.string().exactOptional(),
      spritesheets: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
