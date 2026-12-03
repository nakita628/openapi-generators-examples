import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChatPermissionsSchema } from '../components'

export const postRestrictChatMember = os
  .route({
    method: 'POST',
    path: '/restrictChatMember',
    description:
      'Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate admin rights. Pass *True* for all permissions to lift restrictions from a user. Returns *True* on success.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
      ),
      permissions: ChatPermissionsSchema,
      until_date: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
          ),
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
