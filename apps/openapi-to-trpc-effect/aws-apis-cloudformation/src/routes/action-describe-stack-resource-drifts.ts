import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StackResourceDriftStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeStackResourceDriftsRouter = t.router({
  getActionDescribeStackResourceDrifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackName: Schema.String.check(
            Schema.isPattern(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          StackResourceDriftStatusFilters: Schema.optionalKey(
            Schema.Array(StackResourceDriftStatusSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(4),
            ),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          Action: Schema.Literal('DescribeStackResourceDrifts'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackResourceDrifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeStackResourceDrifts'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
