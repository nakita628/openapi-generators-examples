import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetTraceGraphResultSchema, TraceIdSchema } from '../components'

export const postTraceGraph = os
  .route({
    method: 'POST',
    path: '/TraceGraph',
    description: 'Retrieves a service graph for one or more specific trace IDs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      TraceIds: type(TraceIdSchema)
        .array()
        .describe('Trace IDs of requests for which to generate a service graph.'),
    }),
  )
  .output(GetTraceGraphResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
