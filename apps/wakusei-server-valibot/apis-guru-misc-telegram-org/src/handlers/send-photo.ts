import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

export const postSendPhoto = os
  .route({
    method: 'POST',
    path: '/sendPhoto',
    description:
      'Use this method to send photos. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
