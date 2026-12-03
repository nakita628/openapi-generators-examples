import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UsageEventSchema } from '../components'

const t = initTRPC.create()

export const usageEventsRouter = t.router({
  postUsageEvents: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_event: UsageEventSchema.annotate({
            description: 'Resource object representing usage_event\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
