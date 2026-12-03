import { os } from '@orpc/server'
import { type } from 'arktype'
import { BatchSchema } from '../components'

export const getBatchesId = os
  .route({
    method: 'GET',
    path: '/batches/{id}',
    tags: ['Batches'],
    summary: 'Retrieve a Batch',
    description: 'Returns a Batch',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBatchesId = os
  .route({
    method: 'DELETE',
    path: '/batches/{id}',
    tags: ['Batches'],
    summary: 'Delete the Batch',
    description: 'Deletes the Batch.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    type({
      id: type('string.uuid'),
      'remove_associated_instances?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
