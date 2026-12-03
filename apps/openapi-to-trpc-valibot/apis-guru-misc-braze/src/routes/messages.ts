import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesScheduledBroadcasts: t.procedure
    .input(
      v.partial(
        v.object({
          end_time: v.pipe(v.string(), v.metadata({ examples: ['2018-09-01T00:00:00-04:00'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
