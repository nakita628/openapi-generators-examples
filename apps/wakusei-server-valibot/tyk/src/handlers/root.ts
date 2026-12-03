import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      listen_path: v.string(),
      requests: v.optional(v.nullable(v.array(RequestDefinitionSchema))),
      suppress_parallel_execution: v.optional(v.boolean()),
    }),
  )
  .output(v.array(BatchReplyUnitSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
