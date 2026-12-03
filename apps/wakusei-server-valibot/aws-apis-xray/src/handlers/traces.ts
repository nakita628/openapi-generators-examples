import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(v.string()),
      TraceIds: v.pipe(
        v.array(TraceIdSchema),
        v.description('Specify the trace IDs of requests for which to retrieve segments.'),
      ),
    }),
  )
  .output(BatchGetTracesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
