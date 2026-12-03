import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionTestFailoverRouter = t.router({
  getActionTestFailover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReplicationGroupId: Schema.String,
          NodeGroupId: Schema.String.check(
            Schema.isPattern(/\d+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4, {
              expected: 'a string of at most 4 characters',
            }),
          ),
          Action: Schema.Literal('TestFailover'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestFailover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('TestFailover'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
