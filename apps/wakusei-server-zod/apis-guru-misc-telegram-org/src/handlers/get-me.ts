import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

export const postGetMe = os
  .route({
    method: 'POST',
    path: '/getMe',
    description:
      "A simple method for testing your bot's auth token. Requires no parameters. Returns basic information about the bot in form of a [User](https://core.telegram.org/bots/api/#user) object.",
  })
  .output(z.object({ ok: z.boolean().default(true), result: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
