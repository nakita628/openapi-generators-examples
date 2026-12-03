import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StackInstanceFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackInstancesRouter = t.router({
  getActionListStackInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackSetName: Schema.String,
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
          Filters: Schema.optionalKey(
            Schema.Array(StackInstanceFilterSchema).check(Schema.isMaxLength(3)),
          ),
          StackInstanceAccount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{12}$/)),
          ),
          StackInstanceRegion: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,128}$/)),
          ),
          CallAs: Schema.optionalKey(Schema.Literals(['SELF', 'DELEGATED_ADMIN'])),
          Action: Schema.Literal('ListStackInstances'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListStackInstances'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
