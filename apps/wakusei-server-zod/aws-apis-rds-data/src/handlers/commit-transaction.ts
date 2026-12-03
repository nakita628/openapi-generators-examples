import { os } from '@orpc/server'
import * as z from 'zod'
import { CommitTransactionResponseSchema } from '../components'

export const postCommitTransaction = os
  .route({
    method: 'POST',
    path: '/CommitTransaction',
    description:
      'Ends a SQL transaction started with the <code>BeginTransaction</code> operation and commits the changes.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
      secretArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description: 'The name or ARN of the secret that enables access to the DB cluster.',
        }),
      transactionId: z
        .string()
        .min(0)
        .max(192)
        .meta({ description: 'The identifier of the transaction to end and commit.' }),
    }),
  )
  .output(CommitTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
