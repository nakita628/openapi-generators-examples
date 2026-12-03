import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

export const postForwardMessage = os
  .route({
    method: 'POST',
    path: '/forwardMessage',
    description:
      'Use this method to forward messages of any kind. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      disable_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          ),
        ),
      ),
      from_chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
        ),
      ),
      message_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Message identifier in the chat specified in *from\\_chat\\_id*'),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
