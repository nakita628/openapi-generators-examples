import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SlackMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const slackRouter = t.router({
  getSlack: t.procedure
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
  postSlack: t.procedure
    .input(SlackMessageRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
