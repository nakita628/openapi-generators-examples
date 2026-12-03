import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionFailoverGlobalClusterRouter = t.router({
  getActionFailoverGlobalCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalClusterIdentifier: Schema.String.check(
            Schema.isPattern(/[A-Za-z][0-9A-Za-z-:._]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          TargetDbClusterIdentifier: Schema.String.check(
            Schema.isPattern(/[A-Za-z][0-9A-Za-z-:._]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          Action: Schema.Literal('FailoverGlobalCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverGlobalCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('FailoverGlobalCluster'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
