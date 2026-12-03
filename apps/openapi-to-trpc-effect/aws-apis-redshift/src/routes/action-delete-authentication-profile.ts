import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteAuthenticationProfileRouter = t.router({
  getActionDeleteAuthenticationProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthenticationProfileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          Action: Schema.Literal('DeleteAuthenticationProfile'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAuthenticationProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteAuthenticationProfile'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
