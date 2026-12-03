import { os } from '@orpc/server'
import * as z from 'zod'
import { RollbackTransactionResponseSchema } from '../components'

export const postRollbackTransaction = os
  .route({
    method: 'POST',
    path: '/RollbackTransaction',
    description:
      'Performs a rollback of a transaction. Rolling back a transaction cancels its changes.',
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
        .meta({ description: 'The identifier of the transaction to roll back.' }),
    }),
  )
  .output(RollbackTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
