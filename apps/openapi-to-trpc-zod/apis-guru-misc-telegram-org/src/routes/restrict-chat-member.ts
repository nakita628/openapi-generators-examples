import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChatPermissionsSchema } from '../components'

const t = initTRPC.create()

export const restrictChatMemberRouter = t.router({
  postRestrictChatMember: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          }),
        permissions: ChatPermissionsSchema,
        until_date: z
          .int()
          .meta({
            description:
              'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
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
