import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChatPermissionsSchema } from '../components'

const t = initTRPC.create()

export const setChatPermissionsRouter = t.router({
  postSetChatPermissions: t.procedure
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          ),
        ),
        permissions: ChatPermissionsSchema,
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
