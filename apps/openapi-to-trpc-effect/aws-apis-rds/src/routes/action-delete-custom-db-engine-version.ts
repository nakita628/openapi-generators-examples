import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteCustomDBEngineVersionRouter = t.router({
  getActionDeleteCustomDBEngineVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Engine: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]{1,35}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 35, {
              expected: 'a string of at most 35 characters',
            }),
          ),
          EngineVersion: Schema.String.check(
            Schema.isPattern(/^[a-z0-9_.-]{1,60}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ),
          Action: Schema.Literal('DeleteCustomDBEngineVersion'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomDBEngineVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteCustomDBEngineVersion'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
