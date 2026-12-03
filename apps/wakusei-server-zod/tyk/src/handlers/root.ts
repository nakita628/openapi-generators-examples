import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchReplyUnitSchema, RequestDefinitionSchema } from '../components'

export const postListenPathTykBatch = os
  .route({
    method: 'POST',
    path: '/{listen_path}/tyk/batch',
    tags: ['Batch requests'],
    summary: 'Run batch request.',
    description: 'Endpoint to run batch request.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      listen_path: z.string(),
      requests: z.array(RequestDefinitionSchema).nullable().exactOptional(),
      suppress_parallel_execution: z.boolean().exactOptional(),
    }),
  )
  .output(z.array(BatchReplyUnitSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
