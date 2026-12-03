import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DimensionFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListMetricsRouter = t.router({
  getActionListMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^:].*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          MetricName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Dimensions: Schema.optionalKey(
            Schema.Array(DimensionFilterSchema).check(Schema.isMaxLength(10)),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          RecentlyActive: Schema.optionalKey(Schema.Literal('PT3H')),
          IncludeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
          OwningAccount: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Action: Schema.Literal('ListMetrics'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListMetrics'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
