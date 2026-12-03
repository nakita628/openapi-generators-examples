import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RollbackTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const RollbackTransactionRouter = t.router({
  postRollbackTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 11, {
              expected: 'a string of at least 11 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
          }),
          secretArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 11, {
              expected: 'a string of at least 11 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description: 'The name or ARN of the secret that enables access to the DB cluster.',
          }),
          transactionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 192, {
              expected: 'a string of at most 192 characters',
            }),
          ).annotate({ description: 'The identifier of the transaction to roll back.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RollbackTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
