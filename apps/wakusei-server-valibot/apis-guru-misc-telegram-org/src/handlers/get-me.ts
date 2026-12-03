import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const postGetMe = os
  .route({
    method: 'POST',
    path: '/getMe',
    description:
      "A simple method for testing your bot's auth token. Requires no parameters. Returns basic information about the bot in form of a [User](https://core.telegram.org/bots/api/#user) object.",
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
