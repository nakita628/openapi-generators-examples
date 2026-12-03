import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionTagRoleRouter = t.router({
  getActionTagRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RoleName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          Tags: Schema.Array(TagSchema).check(Schema.isMaxLength(50)),
          Action: Schema.Literal('TagRole'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTagRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Action: Schema.Literal('TagRole'), Version: Schema.Literal('2010-05-08') }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
