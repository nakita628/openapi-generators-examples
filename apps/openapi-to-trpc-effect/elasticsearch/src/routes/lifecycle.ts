import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IndicesGetDataLifecycleStatsDataStreamStatsSchema,
  TypesDurationValueUnitMillisSchema,
} from '../components'

const t = initTRPC.create()

export const lifecycleRouter = t.router({
  getLifecycleStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_stream_count: Schema.Number.annotate({
            description:
              'The count of data streams currently being managed by the data stream lifecycle.',
          }),
          data_streams: Schema.Array(IndicesGetDataLifecycleStatsDataStreamStatsSchema).annotate({
            description:
              'Information about the data streams that are managed by the data stream lifecycle.',
          }),
          last_run_duration_in_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description: 'The duration of the last data stream lifecycle execution.',
            }),
          ),
          time_between_starts_in_millis: Schema.optionalKey(
            TypesDurationValueUnitMillisSchema.annotate({
              description:
                'The time that passed between the start of the last two data stream lifecycle executions.\nThis value should amount approximately to `data_streams.lifecycle.poll_interval`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
