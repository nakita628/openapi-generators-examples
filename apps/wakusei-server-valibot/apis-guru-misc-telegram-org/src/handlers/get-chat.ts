import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChatSchema } from '../components'

export const postGetChat = os
  .route({
    method: 'POST',
    path: '/getChat',
    description:
      'Use this method to get up to date information about the chat (current name of the user for one-on-one conversations, current username of a user, group or channel, etc.). Returns a [Chat](https://core.telegram.org/bots/api/#chat) object on success.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: ChatSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
