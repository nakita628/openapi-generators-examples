import { os } from '@orpc/server'
import * as z from 'zod'
import { StartTransactionResponseSchema } from '../components'

export const postStartTransaction = os
  .route({
    method: 'POST',
    path: '/StartTransaction',
    description:
      'Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransactionType: z
        .enum(['READ_AND_WRITE', 'READ_ONLY'])
        .meta({
          description:
            'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
        })
        .exactOptional(),
    }),
  )
  .output(StartTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
