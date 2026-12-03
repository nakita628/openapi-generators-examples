import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IndicesGetDataLifecycleStatsDataStreamStatsSchema,
  TypesDurationValueUnitMillisSchema,
} from '../components'

export const getLifecycleStats = os
  .route({
    method: 'GET',
    path: '/_lifecycle/stats',
    tags: ['data stream'],
    summary: 'Get data stream lifecycle stats',
    description:
      'Get statistics about the data streams that are managed by a data stream lifecycle.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .output(
    type({
      data_stream_count: type('number').describe(
        'The count of data streams currently being managed by the data stream lifecycle.',
      ),
      data_streams: type(IndicesGetDataLifecycleStatsDataStreamStatsSchema)
        .array()
        .describe(
          'Information about the data streams that are managed by the data stream lifecycle.',
        ),
      'last_run_duration_in_millis?': TypesDurationValueUnitMillisSchema.describe(
        'The duration of the last data stream lifecycle execution.',
      ),
      'time_between_starts_in_millis?': TypesDurationValueUnitMillisSchema.describe(
        'The time that passed between the start of the last two data stream lifecycle executions.\nThis value should amount approximately to `data_streams.lifecycle.poll_interval`.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
