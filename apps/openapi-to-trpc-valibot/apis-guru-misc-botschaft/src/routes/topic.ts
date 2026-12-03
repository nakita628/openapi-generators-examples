import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const topicRouter = t.router({
  getTopicTopicName: t.procedure
    .input(
      v.object({
        topic_name: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
