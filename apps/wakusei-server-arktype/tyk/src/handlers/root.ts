import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      listen_path: type('string'),
      'requests?': type(type(RequestDefinitionSchema).array()).or('null'),
      'suppress_parallel_execution?': type('boolean'),
    }),
  )
  .output(type(BatchReplyUnitSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
