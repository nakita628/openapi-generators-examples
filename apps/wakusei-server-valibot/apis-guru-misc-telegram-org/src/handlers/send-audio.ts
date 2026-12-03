import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

export const postSendAudio = os
  .route({
    method: 'POST',
    path: '/sendAudio',
    description:
      'Use this method to send audio files, if you want Telegram clients to display them in the music player. Your audio must be in the .MP3 or .M4A format. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned. Bots can currently send audio files of up to 50 MB in size, this limit may be changed in the future.\n\nFor sending voice messages, use the [sendVoice](https://core.telegram.org/bots/api/#sendvoice) method instead.',
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
