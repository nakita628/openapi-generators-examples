import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

export const postForwardMessage = os
  .route({
    method: 'POST',
    path: '/forwardMessage',
    description:
      'Use this method to forward messages of any kind. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'disable_notification?': type('boolean').describe(
        'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      ),
      from_chat_id: type('number.integer | string').describe(
        'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
      ),
      message_id: type('number.integer').describe(
        'Message identifier in the chat specified in *from\\_chat\\_id*',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
