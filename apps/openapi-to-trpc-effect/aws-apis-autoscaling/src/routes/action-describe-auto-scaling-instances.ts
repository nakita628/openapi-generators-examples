import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAutoScalingInstancesRouter = t.router({
  getActionDescribeAutoScalingInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceIds: Schema.optionalKey(Schema.Array(XmlStringMaxLen19Schema)),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeAutoScalingInstances'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeAutoScalingInstances'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
