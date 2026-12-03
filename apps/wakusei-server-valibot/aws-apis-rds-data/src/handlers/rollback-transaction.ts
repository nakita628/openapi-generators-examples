import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
      secretArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The name or ARN of the secret that enables access to the DB cluster.'),
      ),
      transactionId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
        v.description('The identifier of the transaction to roll back.'),
      ),
    }),
  )
  .output(RollbackTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
