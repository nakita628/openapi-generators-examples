import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDeleteMessage = os
  .route({
    method: 'POST',
    path: '/deleteMessage',
    description:
      'Use this method to delete a message, including service messages, with the following limitations:  \n\\- A message can only be deleted if it was sent less than 48 hours ago.  \n\\- A dice message in a private chat can only be deleted if it was sent more than 24 hours ago.  \n\\- Bots can delete outgoing messages in private chats, groups, and supergroups.  \n\\- Bots can delete incoming messages in private chats.  \n\\- Bots granted *can\\_post\\_messages* permissions can delete outgoing messages in channels.  \n\\- If the bot is an administrator of a group, it can delete any message there.  \n\\- If the bot has *can\\_delete\\_messages* permission in a supergroup or a channel, it can delete any message there.  \nReturns *True* on success.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      message_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Identifier of the message to delete'),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
