import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, BatchDeleteWorldsResponseSchema } from '../components'

export const postBatchDeleteWorlds = os
  .route({
    method: 'POST',
    path: '/batchDeleteWorlds',
    description: 'Deletes one or more worlds in a batch operation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      worlds: z
        .array(ArnSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
        }),
    }),
  )
  .output(BatchDeleteWorldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
