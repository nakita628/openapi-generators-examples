import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChatPermissionsSchema } from '../components'

const t = initTRPC.create()

export const setChatPermissionsRouter = t.router({
  postSetChatPermissions: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          }),
        permissions: ChatPermissionsSchema,
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
