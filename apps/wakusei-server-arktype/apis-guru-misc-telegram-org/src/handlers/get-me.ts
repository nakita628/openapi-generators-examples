import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const postGetMe = os
  .route({
    method: 'POST',
    path: '/getMe',
    description:
      "A simple method for testing your bot's auth token. Requires no parameters. Returns basic information about the bot in form of a [User](https://core.telegram.org/bots/api/#user) object.",
  })
  .output(type({ ok: 'boolean', result: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
