import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, BatchDeleteWorldsResponseSchema } from '../components'

export const postBatchDeleteWorlds = os
  .route({
    method: 'POST',
    path: '/batchDeleteWorlds',
    description: 'Deletes one or more worlds in a batch operation.',
    successDescription: 'Success',
  })
  .input(
    type({
      worlds: type(type(ArnSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('A list of Amazon Resource Names (arns) that correspond to worlds to delete.'),
    }),
  )
  .output(BatchDeleteWorldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
