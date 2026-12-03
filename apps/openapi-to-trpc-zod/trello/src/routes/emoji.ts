import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmojiSchema } from '../components'

const t = initTRPC.create()

export const emojiRouter = t.router({
  getEmoji: t.procedure
    .input(
      z.object({
        locale: z.string().exactOptional(),
        spritesheets: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(EmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
