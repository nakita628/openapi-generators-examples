import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceRefreshesRouter = t.router({
  getActionDescribeInstanceRefreshes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AutoScalingGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          InstanceRefreshIds: Schema.optionalKey(Schema.Array(XmlStringMaxLen255Schema)),
          NextToken: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('DescribeInstanceRefreshes'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceRefreshes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeInstanceRefreshes'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
