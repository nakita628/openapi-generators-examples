import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const deleteMessageRouter = t.router({
  postDeleteMessage: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
        message_id: z.int().meta({ description: 'Identifier of the message to delete' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
