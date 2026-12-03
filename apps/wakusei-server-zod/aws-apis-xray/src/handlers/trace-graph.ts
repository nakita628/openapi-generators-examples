import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTraceGraphResultSchema, TraceIdSchema } from '../components'

export const postTraceGraph = os
  .route({
    method: 'POST',
    path: '/TraceGraph',
    description: 'Retrieves a service graph for one or more specific trace IDs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      TraceIds: z
        .array(TraceIdSchema)
        .meta({ description: 'Trace IDs of requests for which to generate a service graph.' }),
    }),
  )
  .output(GetTraceGraphResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
