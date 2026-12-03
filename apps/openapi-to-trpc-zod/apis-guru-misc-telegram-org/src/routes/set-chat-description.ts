import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const setChatDescriptionRouter = t.router({
  postSetChatDescription: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
        description: z
          .string()
          .meta({ description: 'New chat description, 0-255 characters' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
