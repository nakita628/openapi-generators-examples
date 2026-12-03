import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DiscordMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const discordRouter = t.router({
  getDiscord: t.procedure
    .input(
      z.object({
        channel: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscord: t.procedure
    .input(DiscordMessageRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
