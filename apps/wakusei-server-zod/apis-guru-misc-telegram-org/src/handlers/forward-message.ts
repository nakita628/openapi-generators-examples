import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

export const postForwardMessage = os
  .route({
    method: 'POST',
    path: '/forwardMessage',
    description:
      'Use this method to forward messages of any kind. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      disable_notification: z
        .boolean()
        .meta({
          description:
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      from_chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
        }),
      message_id: z
        .int()
        .meta({ description: 'Message identifier in the chat specified in *from\\_chat\\_id*' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
