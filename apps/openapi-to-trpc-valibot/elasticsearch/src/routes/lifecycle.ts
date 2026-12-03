import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IndicesGetDataLifecycleStatsDataStreamStatsSchema,
  TypesDurationValueUnitMillisSchema,
} from '../components'

const t = initTRPC.create()

export const lifecycleRouter = t.router({
  getLifecycleStats: t.procedure
    .output(
      v.object({
        data_stream_count: v.pipe(
          v.number(),
          v.description(
            'The count of data streams currently being managed by the data stream lifecycle.',
          ),
        ),
        data_streams: v.pipe(
          v.array(IndicesGetDataLifecycleStatsDataStreamStatsSchema),
          v.description(
            'Information about the data streams that are managed by the data stream lifecycle.',
          ),
        ),
        last_run_duration_in_millis: v.optional(
          v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description('The duration of the last data stream lifecycle execution.'),
          ),
        ),
        time_between_starts_in_millis: v.optional(
          v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'The time that passed between the start of the last two data stream lifecycle executions.\nThis value should amount approximately to `data_streams.lifecycle.poll_interval`.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
