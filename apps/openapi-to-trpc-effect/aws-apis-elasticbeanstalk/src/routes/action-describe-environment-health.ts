import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnvironmentHealthAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEnvironmentHealthRouter = t.router({
  getActionDescribeEnvironmentHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          EnvironmentId: Schema.optionalKey(Schema.String),
          AttributeNames: Schema.optionalKey(Schema.Array(EnvironmentHealthAttributeSchema)),
          Action: Schema.Literal('DescribeEnvironmentHealth'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeEnvironmentHealth'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
