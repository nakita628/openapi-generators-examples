import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetChatMembersCount = os
  .route({
    method: 'POST',
    path: '/getChatMembersCount',
    description:
      'Use this method to get the number of members in a chat. Returns *Int* on success.',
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
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.pipe(v.number(), v.integer()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
