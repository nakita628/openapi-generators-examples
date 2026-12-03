import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OptionSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationOptionsRouter = t.router({
  getActionDescribeConfigurationOptions: t.procedure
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
          TemplateName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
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
          SolutionStackName: Schema.optionalKey(Schema.String),
          PlatformArn: Schema.optionalKey(Schema.String),
          Options: Schema.optionalKey(Schema.Array(OptionSpecificationSchema)),
          Action: Schema.Literal('DescribeConfigurationOptions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeConfigurationOptions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
