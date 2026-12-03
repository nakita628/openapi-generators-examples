import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getUsersForTopicRouter = t.router({
  getGetUsersForTopic: t.procedure
    .input(
      z.object({
        topic_id: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
