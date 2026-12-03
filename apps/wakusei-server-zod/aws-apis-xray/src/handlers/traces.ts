import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      NextToken: z.string().exactOptional(),
      TraceIds: z
        .array(TraceIdSchema)
        .meta({ description: 'Specify the trace IDs of requests for which to retrieve segments.' }),
    }),
  )
  .output(BatchGetTracesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
