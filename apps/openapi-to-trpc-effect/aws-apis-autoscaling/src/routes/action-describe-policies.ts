import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceNameSchema, XmlStringMaxLen64Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribePoliciesRouter = t.router({
  getActionDescribePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          PolicyNames: Schema.optionalKey(Schema.Array(ResourceNameSchema)),
          PolicyTypes: Schema.optionalKey(Schema.Array(XmlStringMaxLen64Schema)),
          NextToken: Schema.optionalKey(Schema.String),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('DescribePolicies'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribePolicies'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
