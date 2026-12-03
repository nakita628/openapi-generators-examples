import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UsageEventSchema } from '../components'

const t = initTRPC.create()

export const usageEventsRouter = t.router({
  postUsageEvents: t.procedure
    .output(
      v.pipe(
        v.object({
          usage_event: v.pipe(
            UsageEventSchema,
            v.description('Resource object representing usage_event\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
