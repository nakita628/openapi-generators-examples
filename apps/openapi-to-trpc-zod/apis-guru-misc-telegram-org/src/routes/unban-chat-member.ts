import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const unbanChatMemberRouter = t.router({
  postUnbanChatMember: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target group or username of the target supergroup or channel (in the format `@username`)',
          }),
        only_if_banned: z
          .boolean()
          .meta({ description: 'Do nothing if the user is not banned' })
          .exactOptional(),
        user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
