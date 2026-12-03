import { os } from '@orpc/server'
import * as z from 'zod'
import { ExtendTransactionResponseSchema } from '../components'

export const postExtendTransaction = os
  .route({
    method: 'POST',
    path: '/ExtendTransaction',
    description:
      '<p>Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted.</p> <p>Write transactions that remain idle for a long period are automatically aborted unless explicitly extended.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'The transaction to extend.' })
        .exactOptional(),
    }),
  )
  .output(ExtendTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
