import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SlackMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const slackRouter = t.router({
  getSlack: t.procedure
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
  postSlack: t.procedure
    .input(SlackMessageRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
