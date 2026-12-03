import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteClusterParameterGroupRouter = t.router({
  getActionDeleteClusterParameterGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ParameterGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('DeleteClusterParameterGroup'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterParameterGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteClusterParameterGroup'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
