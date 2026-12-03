import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const setChatAdministratorCustomTitleRouter = t.router({
  postSetChatAdministratorCustomTitle: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          }),
        custom_title: z
          .string()
          .meta({
            description:
              'New custom title for the administrator; 0-16 characters, emoji are not allowed',
          }),
        user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
