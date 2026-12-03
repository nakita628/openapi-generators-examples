import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSetChatAdministratorCustomTitle = os
  .route({
    method: 'POST',
    path: '/setChatAdministratorCustomTitle',
    description:
      'Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns *True* on success.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
      ),
      custom_title: v.pipe(
        v.string(),
        v.description(
          'New custom title for the administrator; 0-16 characters, emoji are not allowed',
        ),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the target user'),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
