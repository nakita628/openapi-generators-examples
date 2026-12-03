import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeTypeRegistrationRouter = t.router({
  getActionDescribeTypeRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RegistrationToken: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Action: Schema.Literal('DescribeTypeRegistration'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTypeRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeTypeRegistration'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
