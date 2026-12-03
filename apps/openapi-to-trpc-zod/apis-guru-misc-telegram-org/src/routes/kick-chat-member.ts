import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const kickChatMemberRouter = t.router({
  postKickChatMember: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
          }),
        until_date: z
          .int()
          .meta({
            description:
              'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
          })
          .exactOptional(),
        user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
