import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChatSchema } from '../components'

const t = initTRPC.create()

export const getChatRouter = t.router({
  postGetChat: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: ChatSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
