import { os } from '@orpc/server'
import { type } from 'arktype'
import { BatchGetTracesResultSchema, TraceIdSchema } from '../components'

export const postTraces = os
  .route({
    method: 'POST',
    path: '/Traces',
    description:
      'Retrieves a list of traces specified by ID. Each trace is a collection of segment documents that originates from a single request. Use <code>GetTraceSummaries</code> to get a list of trace IDs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      TraceIds: type(TraceIdSchema)
        .array()
        .describe('Specify the trace IDs of requests for which to retrieve segments.'),
    }),
  )
  .output(BatchGetTracesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
