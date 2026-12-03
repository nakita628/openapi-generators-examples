import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeTransactionResponseSchema } from '../components'

export const postDescribeTransaction = os
  .route({
    method: 'POST',
    path: '/DescribeTransaction',
    description: 'Returns the details of a single transaction.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'The transaction for which to return status.' }),
    }),
  )
  .output(DescribeTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
