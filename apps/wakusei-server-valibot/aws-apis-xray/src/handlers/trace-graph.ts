import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetTraceGraphResultSchema, TraceIdSchema } from '../components'

export const postTraceGraph = os
  .route({
    method: 'POST',
    path: '/TraceGraph',
    description: 'Retrieves a service graph for one or more specific trace IDs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NextToken: v.optional(v.string()),
      TraceIds: v.pipe(
        v.array(TraceIdSchema),
        v.description('Trace IDs of requests for which to generate a service graph.'),
      ),
    }),
  )
  .output(GetTraceGraphResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
