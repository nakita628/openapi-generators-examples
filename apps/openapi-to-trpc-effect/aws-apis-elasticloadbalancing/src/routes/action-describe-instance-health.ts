import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceHealthRouter = t.router({
  getActionDescribeInstanceHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          Instances: Schema.optionalKey(Schema.Array(InstanceSchema)),
          Action: Schema.Literal('DescribeInstanceHealth'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeInstanceHealth'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
