import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeEnvironmentResourcesRouter = t.router({
  getActionDescribeEnvironmentResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EnvironmentId: Schema.optionalKey(Schema.String),
          EnvironmentName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          Action: Schema.Literal('DescribeEnvironmentResources'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeEnvironmentResources'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
