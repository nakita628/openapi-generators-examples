import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetAccessKeyInfoRouter = t.router({
  getActionGetAccessKeyInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccessKeyId: Schema.String.check(
            Schema.isPattern(/[\w]*/),
            Schema.makeFilter((input) => [...input].length >= 16, {
              expected: 'a string of at least 16 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Action: Schema.Literal('GetAccessKeyInfo'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccessKeyInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetAccessKeyInfo'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
