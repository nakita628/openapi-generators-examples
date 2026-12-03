import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

export const postSendDocument = os
  .route({
    method: 'POST',
    path: '/sendDocument',
    description:
      'Use this method to send general files. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned. Bots can currently send files of any type of up to 50 MB in size, this limit may be changed in the future.',
  })
  .output(type({ ok: 'boolean', result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
