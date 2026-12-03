import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DiscordMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const discordRouter = t.router({
  getDiscord: t.procedure
    .input(
      v.object({
        channel: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscord: t.procedure
    .input(DiscordMessageRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
