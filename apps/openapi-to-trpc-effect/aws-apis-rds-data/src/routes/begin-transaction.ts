import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BeginTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const BeginTransactionRouter = t.router({
  postBeginTransaction: t.procedure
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
          database: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the database.' }),
          ),
          schema: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the database schema.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BeginTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
