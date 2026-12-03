import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          event: v.pipe(v.string(), v.metadata({ examples: ['event_name'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['24'] })),
          unit: v.pipe(v.string(), v.metadata({ examples: ['hour'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2014-12-10T23:59:59-05:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsList: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.string(), v.metadata({ examples: ['3'] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
