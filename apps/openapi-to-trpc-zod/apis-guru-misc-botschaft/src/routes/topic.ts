import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const topicRouter = t.router({
  getTopicTopicName: t.procedure
    .input(
      z.object({
        topic_name: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
