import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VersionLabelSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeApplicationVersionsRouter = t.router({
  getActionDescribeApplicationVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          VersionLabels: Schema.optionalKey(Schema.Array(VersionLabelSchema)),
          MaxRecords: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeApplicationVersions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeApplicationVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeApplicationVersions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
