import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServiceUpdateStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeServiceUpdatesRouter = t.router({
  getActionDescribeServiceUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ServiceUpdateName: Schema.optionalKey(Schema.String),
          ServiceUpdateStatus: Schema.optionalKey(
            Schema.Array(ServiceUpdateStatusSchema).check(Schema.isMaxLength(3)),
          ),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeServiceUpdates'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeServiceUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeServiceUpdates'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
