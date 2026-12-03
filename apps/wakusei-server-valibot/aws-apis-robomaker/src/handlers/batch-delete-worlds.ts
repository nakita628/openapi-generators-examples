import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, BatchDeleteWorldsResponseSchema } from '../components'

export const postBatchDeleteWorlds = os
  .route({
    method: 'POST',
    path: '/batchDeleteWorlds',
    description: 'Deletes one or more worlds in a batch operation.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      worlds: v.pipe(
        v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
        ),
      ),
    }),
  )
  .output(BatchDeleteWorldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
