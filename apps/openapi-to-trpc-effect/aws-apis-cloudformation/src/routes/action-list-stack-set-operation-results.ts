import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationResultFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackSetOperationResultsRouter = t.router({
  getActionListStackSetOperationResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackSetName: Schema.String,
          OperationId: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          CallAs: Schema.optionalKey(Schema.Literals(['SELF', 'DELEGATED_ADMIN'])),
          Filters: Schema.optionalKey(
            Schema.Array(OperationResultFilterSchema).check(Schema.isMaxLength(1)),
          ),
          Action: Schema.Literal('ListStackSetOperationResults'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackSetOperationResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListStackSetOperationResults'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
