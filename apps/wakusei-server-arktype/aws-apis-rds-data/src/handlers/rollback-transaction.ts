import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      secretArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name or ARN of the secret that enables access to the DB cluster.'),
      transactionId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
        .describe('The identifier of the transaction to roll back.'),
    }),
  )
  .output(RollbackTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
