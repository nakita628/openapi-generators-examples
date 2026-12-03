import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsageEventSchema } from '../components'

const t = initTRPC.create()

export const usageEventsRouter = t.router({
  postUsageEvents: t.procedure
    .output(
      z
        .object({
          usage_event: UsageEventSchema.meta({
            description: 'Resource object representing usage_event\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
