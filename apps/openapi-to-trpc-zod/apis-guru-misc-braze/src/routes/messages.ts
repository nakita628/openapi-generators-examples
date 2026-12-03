import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesScheduledBroadcasts: t.procedure
    .input(
      z.object({
        end_time: z
          .string()
          .meta({ examples: ['2018-09-01T00:00:00-04:00'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
