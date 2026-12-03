import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeUsersRouter = t.router({
  getActionDescribeUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[a-zA-Z]*/))),
          UserId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z0-9\-]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          Filters: Schema.optionalKey(Schema.Array(FilterSchema)),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeUsers'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeUsers'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
