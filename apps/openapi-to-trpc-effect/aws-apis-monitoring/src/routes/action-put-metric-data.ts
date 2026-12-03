import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetricDatumSchema } from '../components'

const t = initTRPC.create()

export const ActionPutMetricDataRouter = t.router({
  getActionPutMetricData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Namespace: Schema.String.check(
            Schema.isPattern(/[^:].*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          MetricData: Schema.Array(MetricDatumSchema),
          Action: Schema.Literal('PutMetricData'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutMetricData'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
