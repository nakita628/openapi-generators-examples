import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { XmlStringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScalingActivitiesRouter = t.router({
  getActionDescribeScalingActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivityIds: Schema.optionalKey(Schema.Array(XmlStringSchema)),
          AutoScalingGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          IncludeDeletedGroups: Schema.optionalKey(Schema.Boolean),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeScalingActivities'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScalingActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeScalingActivities'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
