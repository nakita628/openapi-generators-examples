import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const unpinChatMessageRouter = t.router({
  postUnpinChatMessage: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
        message_id: z
          .int()
          .meta({
            description:
              'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
