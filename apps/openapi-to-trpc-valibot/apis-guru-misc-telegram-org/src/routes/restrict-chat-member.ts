import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChatPermissionsSchema } from '../components'

const t = initTRPC.create()

export const restrictChatMemberRouter = t.router({
  postRestrictChatMember: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
