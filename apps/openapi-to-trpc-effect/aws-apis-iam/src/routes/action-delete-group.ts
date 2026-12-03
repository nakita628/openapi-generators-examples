import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteGroupRouter = t.router({
  getActionDeleteGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Action: Schema.Literal('DeleteGroup'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteGroup'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
