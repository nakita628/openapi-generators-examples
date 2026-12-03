import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

export const postSendPhoto = os
  .route({
    method: 'POST',
    path: '/sendPhoto',
    description:
      'Use this method to send photos. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .output(type({ ok: 'boolean', result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
