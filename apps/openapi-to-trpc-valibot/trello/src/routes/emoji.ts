import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmojiSchema } from '../components'

const t = initTRPC.create()

export const emojiRouter = t.router({
  getEmoji: t.procedure
    .input(
      v.object({ locale: v.optional(v.string()), spritesheets: v.optional(v.boolean(), false) }),
    )
    .output(EmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
